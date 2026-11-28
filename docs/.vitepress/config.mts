import { fileURLToPath } from "node:url";
import { defineConfig, type DefaultTheme, type LocaleConfig } from "vitepress";
import type { Words } from "./locales/words.mts";
import en from "./locales/en.mts";
import fr from "./locales/fr.mts";
import de from "./locales/de.mts";
import es from "./locales/es.mts";

const BASE = "/";
const SITE = "https://markdown-pdf.matinfo.tech/";

// English sits at the site root; every other language under its own folder (docs/fr/...).
const LANGS: Record<string, Words> = { root: en, fr, de, es };

/** The path prefix of a language: "" for English, "/fr" for French. */
function prefixOf(key: string): string {
  return key === "root" ? "" : `/${key}`;
}

/** The language of a page and its path inside that language: "fr/start.md" → fr, "start.md". */
function splitLocale(relativePath: string): { key: string; path: string } {
  const first = relativePath.split("/")[0];
  if (first !== "root" && first in LANGS) return { key: first, path: relativePath.slice(first.length + 1) };
  return { key: "root", path: relativePath };
}

export default defineConfig({
  title: "Markdown PDF Export",
  description: en.description,
  base: BASE,
  appearance: "dark",
  cleanUrls: true,

  locales: Object.fromEntries(
    Object.entries(LANGS).map(([key, words]) => [
      key,
      { label: words.label, lang: words.lang, description: words.description, themeConfig: themeConfigFor(key, words) },
    ]),
  ) as LocaleConfig<DefaultTheme.Config>,

  head: [
    ["link", { rel: "icon", type: "image/png", href: `${BASE}logo.png` }],
    ["meta", { name: "theme-color", content: "#262624" }],
    ["meta", { name: "google-site-verification", content: "EK5OfVCQeIjj5648JHxbpWAsacMds0NGWNbHp9Wbkxs" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "Markdown PDF Export" }],
    ["meta", { property: "og:image", content: `${SITE}img/banner.jpeg` }],
    ["meta", { property: "og:image:width", content: "1456" }],
    ["meta", { property: "og:image:height", content: "720" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: `${SITE}img/banner.jpeg` }],
  ],

  sitemap: { hostname: SITE },

  // Per-page title and description for link previews and search results, and the same page in
  // the other languages for search engines.
  transformHead({ pageData }) {
    const { key, path } = splitLocale(pageData.relativePath);
    const title = pageData.frontmatter.title ?? pageData.title;
    const description = pageData.frontmatter.description ?? pageData.description ?? LANGS[key].description;
    const route = path.replace(/(index)?\.md$/, "");
    const urlIn = (lang: string) => SITE + (lang === "root" ? "" : `${lang}/`) + route;
    const head: [string, Record<string, string>][] = [
      ["meta", { property: "og:title", content: title ? `${title} | Markdown PDF Export` : "Markdown PDF Export" }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:url", content: urlIn(key) }],
      ["link", { rel: "canonical", href: urlIn(key) }],
    ];
    if (!pageData.isNotFound) {
      for (const [lang, words] of Object.entries(LANGS)) {
        head.push(["link", { rel: "alternate", hreflang: words.lang.split("-")[0], href: urlIn(lang) }]);
      }
      head.push(["link", { rel: "alternate", hreflang: "x-default", href: urlIn("root") }]);
    }
    return head;
  },

  // Main pages: one quiet column, no sidebar. Advanced and reference keep the docs layout.
  transformPageData(page) {
    const detailed = /^(advanced|reference)\//.test(splitLocale(page.relativePath).path);
    if (!detailed && page.frontmatter.layout !== "page") {
      page.frontmatter.sidebar ??= false;
      page.frontmatter.aside ??= false;
      page.frontmatter.outline ??= false;
      page.frontmatter.pageClass ??= "simple";
    }
  },

  vite: {
    server: { fs: { allow: [fileURLToPath(new URL("../..", import.meta.url))] } },
  },

  themeConfig: {
    logo: "/logo.png",
    siteTitle: "Markdown PDF",

    socialLinks: [{ icon: "github", link: "https://github.com/matinfo-tech/markdown-pdf-export" }],

    search: {
      provider: "local",
      options: {
        locales: Object.fromEntries(Object.entries(LANGS).map(([key, words]) => [key, { translations: words.search }])),
      },
    },
  },
});

function themeConfigFor(key: string, words: Words): DefaultTheme.Config {
  const p = prefixOf(key);
  const nav = words.nav;
  return {
    nav: [
      { text: nav.start, link: `${p}/start` },
      { text: nav.studio, link: `${p}/studio` },
      { text: nav.editors, link: `${p}/editors` },
      { text: nav.online, link: `${p}/online` },
      { text: nav.help, link: `${p}/help` },
      { text: nav.advanced, link: `${p}/advanced/`, activeMatch: `^${p}/(advanced|reference)/` },
    ],

    sidebar: {
      [`${p}/advanced/`]: sidebarAdvanced(p, words.sidebar),
      [`${p}/reference/`]: sidebarAdvanced(p, words.sidebar),
    },

    footer: { message: words.footer },

    editLink: {
      pattern: "https://github.com/matinfo-tech/markdown-pdf-export/edit/main/docs/:path",
      text: words.editLink,
    },

    outline: { label: words.theme.outline },
    docFooter: { prev: words.theme.prev, next: words.theme.next },
    darkModeSwitchLabel: words.theme.darkModeSwitchLabel,
    lightModeSwitchTitle: words.theme.lightModeSwitchTitle,
    darkModeSwitchTitle: words.theme.darkModeSwitchTitle,
    sidebarMenuLabel: words.theme.sidebarMenuLabel,
    returnToTopLabel: words.theme.returnToTopLabel,
    langMenuLabel: words.theme.langMenuLabel,
    skipToContentLabel: words.theme.skipToContentLabel,
    notFound: words.theme.notFound,
  };
}

function sidebarAdvanced(p: string, s: Words["sidebar"]): DefaultTheme.SidebarItem[] {
  return [
    {
      text: s.advanced,
      items: [
        { text: s.overview, link: `${p}/advanced/` },
        { text: s.settingsFile, link: `${p}/advanced/settings-file` },
        { text: s.perDocument, link: `${p}/advanced/per-document` },
        { text: s.headerFooter, link: `${p}/advanced/header-footer` },
        { text: s.styling, link: `${p}/advanced/styling` },
        { text: s.content, link: `${p}/advanced/content` },
        { text: s.recipes, link: `${p}/advanced/recipes` },
      ],
    },
    {
      text: s.tools,
      items: [
        { text: s.cli, link: `${p}/advanced/cli` },
        { text: s.assistantTools, link: `${p}/advanced/assistant-tools` },
        { text: s.browser, link: `${p}/advanced/browser` },
      ],
    },
    {
      text: s.reference,
      items: [
        { text: s.settings, link: `${p}/reference/settings` },
        { text: s.placeholders, link: `${p}/reference/placeholders` },
        { text: s.structured, link: `${p}/reference/header-footer` },
      ],
    },
  ];
}
