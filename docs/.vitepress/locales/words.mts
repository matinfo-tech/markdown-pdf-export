// The words of the site frame (navigation, sidebar, search box, theme labels) in one language.
// Each language lives in its own file next to this one; config.mts turns them into VitePress locales.
import type { DefaultTheme } from "vitepress";

export interface Words {
  /** Name in the language menu, in that language. */
  label: string;
  /** The `lang` attribute of the pages. */
  lang: string;
  description: string;
  nav: { start: string; studio: string; editors: string; online: string; help: string; advanced: string };
  sidebar: {
    advanced: string;
    overview: string;
    settingsFile: string;
    perDocument: string;
    headerFooter: string;
    styling: string;
    content: string;
    recipes: string;
    tools: string;
    cli: string;
    assistantTools: string;
    browser: string;
    reference: string;
    settings: string;
    placeholders: string;
    structured: string;
  };
  footer: string;
  editLink: string;
  theme: {
    outline: string;
    prev: string;
    next: string;
    darkModeSwitchLabel: string;
    lightModeSwitchTitle: string;
    darkModeSwitchTitle: string;
    sidebarMenuLabel: string;
    returnToTopLabel: string;
    langMenuLabel: string;
    skipToContentLabel: string;
    notFound: { title: string; quote: string; linkLabel: string; linkText: string };
  };
  search: DefaultTheme.LocalSearchOptions["translations"];
}
