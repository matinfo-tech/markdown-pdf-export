// The words of the theme components in the reader's language.
//
// - t(key): text that exists only on this site, from i18n/<lang>.json (English: i18n/en.json).
// - say(english): Studio's own words (studio/strings.json), so the online designer names things
//   as Studio does. Only French has them (i18n/studio.fr.json, copied from the VS Code
//   extension); other languages keep Studio's English labels.
// - to(path): a link to a page of the site in the reader's language.
import { useData, withBase } from "vitepress";
import en from "../i18n/en.json";
import fr from "../i18n/fr.json";
import de from "../i18n/de.json";
import es from "../i18n/es.json";
import studioFr from "../i18n/studio.fr.json";

export type Key = keyof typeof en;
type Values = Record<string, string | number>;

const SITE: Record<string, Partial<Record<Key, string>>> = { root: en, fr, de, es };
const STUDIO: Record<string, Record<string, string>> = { fr: studioFr };

/** Fills `{name}` with its value; unknown names stay as they are ("Page {page} of {pages}"). */
function fill(text: string, values?: Values): string {
  if (!values) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));
}

export function useI18n() {
  const { localeIndex } = useData();

  function t(key: Key, values?: Values): string {
    return fill(SITE[localeIndex.value]?.[key] ?? en[key], values);
  }

  function say(english: string): string {
    return STUDIO[localeIndex.value]?.[english] ?? english;
  }

  function to(path: string): string {
    return withBase(localeIndex.value === "root" ? path : `/${localeIndex.value}${path}`);
  }

  return { t, say, to };
}
