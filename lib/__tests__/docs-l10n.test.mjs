import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The documentation site in other languages (docs/<lang>/) must stay a copy of the English site:
// same pages, same section anchors (so switching language keeps the reader's place and links to
// "#fonts" keep working), and links that stay in the reader's language.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const docs = path.join(root, "docs");
const i18nDir = path.join(docs, ".vitepress/theme/i18n");
const read = (file) => fs.readFileSync(file, "utf8");
const readJson = (file) => JSON.parse(read(file));

/** Languages with a string table: de.json, fr.json... (en.json is English, studio.* is Studio's). */
const LANGS = fs
  .readdirSync(i18nDir)
  .filter((f) => /^[a-z]{2}\.json$/.test(f) && f !== "en.json")
  .map((f) => f.slice(0, 2))
  .sort();

/** The generated settings page: other languages include the English one, with their own title. */
const SETTINGS = "reference/settings.md";

/** Markdown pages under a folder, as paths relative to it, without other languages' folders. */
function pages(dir) {
  const out = [];
  const walk = (sub) => {
    for (const entry of fs.readdirSync(path.join(dir, sub), { withFileTypes: true })) {
      const rel = path.posix.join(sub, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith(".") || ["node_modules", "public"].includes(entry.name)) continue;
        if (sub === "" && LANGS.includes(entry.name)) continue;
        walk(rel);
      } else if (entry.name.endsWith(".md")) out.push(rel);
    }
  };
  walk("");
  return out.sort();
}

/** The page without fenced code blocks, where `#` lines and links are code, not Markdown. */
function withoutCode(text) {
  let fence = null;
  return text
    .split("\n")
    .filter((line) => {
      const m = /^\s*(`{3,}|~{3,})/.exec(line);
      if (m && (!fence || m[1][0] === fence[0])) {
        fence = fence ? null : m[1];
        return false;
      }
      return !fence;
    })
    .join("\n");
}

/** VitePress's heading slug (vitepress/dist/node, `slugify`). */
const slugify = (str) =>
  str
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    // eslint-disable-next-line no-control-regex -- same as VitePress: drop control characters
    .replace(/[\u0000-\u001f]/g, "")
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^(\d)/, "_$1")
    .toLowerCase();

/** A heading's plain text as VitePress reads it: link text kept, markup and inline HTML dropped. */
function headingText(md) {
  return md
    .replace(/<[^>]+>/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|\*)(\S(?:.*?\S)?)\1/g, "$2")
    .replace(/(^|\s)(__|_)(\S(?:.*?\S)?)\2(?=\s|$)/g, "$1$3")
    .replace(/\\(.)/g, "$1")
    .trim();
}

/** The anchor of every heading, in order: a pinned `{#id}` or the slug VitePress would make. */
function anchors(text) {
  const seen = {};
  const out = [];
  for (const [, heading] of withoutCode(text).matchAll(/^#{1,6} (.+)$/gm)) {
    const pinned = /\s*\{#([^}\s]+)\}\s*$/.exec(heading);
    let id = pinned ? pinned[1] : slugify(headingText(heading));
    if (!pinned && id in seen) id = `${id}-${seen[id]++}`;
    else seen[id] = 1;
    out.push(id);
  }
  return out;
}

/** Links to pages of the site written from the root: Markdown `](/…)` and HTML `href="/…"`. */
function rootLinks(text) {
  const prose = withoutCode(text).replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\((\/[^)\s]*)|href="(\/[^"]*)"/g)].map((m) => m[1] ?? m[2]);
}

/** Files of docs/public, which every language shares: images, sample PDFs, the schema. */
const SHARED = /^\/(img|samples|schema)\/|^\/logo\.png$/;

const english = pages(docs);

test("there is at least one other language", () => {
  assert.ok(LANGS.length > 0);
  assert.ok(english.includes("index.md") && english.includes(SETTINGS));
});

for (const lang of LANGS) {
  const dir = path.join(docs, lang);

  test(`${lang}: has every English page and no other`, () => {
    assert.deepEqual(pages(dir), english);
  });

  test(`${lang}: every heading has the anchor of the English heading`, () => {
    for (const page of english) {
      if (page === SETTINGS) continue;
      const file = path.join(dir, page);
      if (!fs.existsSync(file)) continue;
      assert.deepEqual(anchors(read(file)), anchors(read(path.join(docs, page))), `${lang}/${page}`);
    }
  });

  test(`${lang}: the settings page includes the English one`, () => {
    const text = read(path.join(dir, SETTINGS));
    assert.match(text, /<!--\s*@include:\s*\.\.\/\.\.\/reference\/settings\.md\{4,\}\s*-->/);
    assert.equal(anchors(text).length, 1, "only its own title");
  });

  test(`${lang}: links stay in ${lang}`, () => {
    for (const page of english) {
      const file = path.join(dir, page);
      if (!fs.existsSync(file)) continue;
      for (const link of rootLinks(read(file))) {
        assert.ok(link.startsWith(`/${lang}/`) || SHARED.test(link), `${lang}/${page}: ${link}`);
      }
    }
  });

  test(`${lang}: the string table matches the English one`, () => {
    const en = readJson(path.join(i18nDir, "en.json"));
    const local = readJson(path.join(i18nDir, `${lang}.json`));
    assert.deepEqual(Object.keys(local).sort(), Object.keys(en).sort());
    const marks = (s) => [...s.matchAll(/\{\w+\}|<\/?\d+>/g)].map((m) => m[0]).sort();
    for (const [key, text] of Object.entries(en)) {
      assert.deepEqual(marks(local[key]), marks(text), `${lang}.json "${key}" keeps {names} and <n> marks`);
    }
  });
}

test("Studio translations only hold Studio's words", () => {
  const studio = new Set(readJson(path.join(root, "studio/strings.json")));
  for (const file of fs.readdirSync(i18nDir).filter((f) => f.startsWith("studio."))) {
    for (const key of Object.keys(readJson(path.join(i18nDir, file)))) {
      assert.ok(studio.has(key), `${file}: "${key}" is not in studio/strings.json`);
    }
  }
});
