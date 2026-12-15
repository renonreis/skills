#!/usr/bin/env node
// Checks the repository's structure. Run from the repo root:
//   npm install --no-save --no-package-lock yaml@2 && node scripts/validate.mjs
//
// - every skills/<name>/ has a SKILL.md whose frontmatter is strict YAML,
//   with a `name` equal to the folder and a `description` of at most 1024 characters;
// - every skill has README.md and README.pt-BR.md;
// - every English doc that has a translation pair has both files (README, CONTRIBUTING);
// - every skill is listed in the root READMEs and the skill-behavior issue form;
// - relative links in Markdown files point to files that exist.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parse } from "yaml";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const errors = [];
const fail = (file, message) => errors.push(`${relative(root, file) || "."}: ${message}`);

// Skills

const skillsDir = join(root, "skills");
const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
if (skills.length === 0) fail(skillsDir, "no skills found");

for (const name of skills) {
  const dir = join(skillsDir, name);
  const skillFile = join(dir, "SKILL.md");
  if (!existsSync(skillFile)) {
    fail(dir, "missing SKILL.md");
    continue;
  }

  const match = readFileSync(skillFile, "utf8").match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    fail(skillFile, "missing frontmatter (--- ... ---) at the top of the file");
    continue;
  }

  let meta;
  try {
    meta = parse(match[1], { strict: true, uniqueKeys: true });
  } catch (error) {
    fail(skillFile, `frontmatter is not valid YAML: ${error.message.split("\n")[0]}`);
    continue;
  }

  if (typeof meta?.name !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.name)) {
    fail(skillFile, "`name` must be lowercase letters, digits and hyphens");
  } else if (meta.name !== name) {
    fail(skillFile, `\`name\` is "${meta.name}" but the folder is "${name}"`);
  }

  if (typeof meta?.description !== "string" || meta.description.trim() === "") {
    fail(skillFile, "`description` is missing");
  } else if (meta.description.length > 1024) {
    fail(skillFile, `\`description\` has ${meta.description.length} characters (max 1024)`);
  }

  for (const doc of ["README.md", "README.pt-BR.md"]) {
    if (!existsSync(join(dir, doc))) fail(dir, `missing ${doc}`);
  }
}

// Every skill is listed where people pick it

const listings = ["README.md", "README.pt-BR.md", ".github/ISSUE_TEMPLATE/skill-behavior.yml"];
for (const file of listings) {
  const path = join(root, file);
  const text = existsSync(path) ? readFileSync(path, "utf8") : "";
  for (const name of skills) {
    const listed = file.endsWith(".yml")
      ? new RegExp(`^\\s*- ${name}\\s*$`, "m").test(text)
      : text.includes(`(skills/${name}/`);
    if (!listed) fail(path, `skill "${name}" is not listed`);
  }
}

// Markdown files

const ignored = new Set([".git", "node_modules"]);
const markdown = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (ignored.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (entry.endsWith(".md")) markdown.push(path);
  }
})(root);

// Translation pairs: README.md <-> README.pt-BR.md, CONTRIBUTING.md <-> CONTRIBUTING.pt-BR.md

const paired = ["README", "CONTRIBUTING"];
for (const file of markdown) {
  const base = file.split("/").pop();
  for (const doc of paired) {
    const pair =
      base === `${doc}.md` ? `${doc}.pt-BR.md` : base === `${doc}.pt-BR.md` ? `${doc}.md` : null;
    if (pair && !existsSync(join(dirname(file), pair))) fail(file, `missing its pair ${pair}`);
  }
}

// Relative links, outside code blocks

for (const file of markdown) {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = decodeURI(target.split("#")[0]);
    if (!existsSync(resolve(dirname(file), path))) fail(file, `broken link: ${target}`);
  }
}

if (errors.length) {
  console.error(`${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.log(`OK: ${skills.length} skill(s), ${markdown.length} Markdown file(s) checked.`);
