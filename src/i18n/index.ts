import {LEGAL_EAST} from './legal_east';
import {LEGAL_WEST} from './legal_west';
import {LOCALES_EAST} from './locales_east';
import {LOCALES_WEST} from './locales_west';
import {LangCode, LegalAndTrustBundle, PageRoute, SUPPORTED_LANGS, TranslationBundle} from './types';

export * from './types';

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  ...LOCALES_WEST,
  ...LOCALES_EAST,
};

export const LEGAL_TRANSLATIONS: Record<LangCode, LegalAndTrustBundle> = {
  ...LEGAL_WEST,
  ...LEGAL_EAST,
};

const VALID_LANG_SET = new Set<string>(SUPPORTED_LANGS.map((l) => l.code));
const VALID_PAGE_SET = new Set<string>(['home', 'about', 'privacy', 'cookies', 'legal', 'contact']);

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  return Boolean(value && VALID_LANG_SET.has(value));
}

export function isSupportedPage(value: string | null | undefined): value is PageRoute {
  return Boolean(value && VALID_PAGE_SET.has(value));
}

export function detectInitialPage(): PageRoute {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page')?.toLowerCase();
    if (isSupportedPage(page)) {
      return page;
    }
  }
  return 'home';
}

export function detectInitialLanguage(): LangCode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang')?.toLowerCase();
    if (isSupportedLang(queryLang)) {
      return queryLang;
    }

    try {
      const saved = window.localStorage.getItem('pokercue_lang');
      if (isSupportedLang(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }

    const navLangs =
      typeof navigator !== 'undefined'
        ? navigator.languages && navigator.languages.length > 0
          ? navigator.languages
          : [navigator.language]
        : [];

    for (const raw of navLangs) {
      if (!raw) continue;
      const primary = raw.toLowerCase().split('-')[0];
      if (isSupportedLang(primary)) {
        return primary;
      }
    }
  }
  return 'en';
}
