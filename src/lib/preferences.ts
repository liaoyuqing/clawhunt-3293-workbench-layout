import { THEME_STORAGE_KEY, LOCALE_STORAGE_KEY } from '../layouts/constants';

export type ThemeMode = 'light' | 'dark';
export type LocaleCode = 'zh-CN' | 'en-US';

export function readTheme(): ThemeMode {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(mode: ThemeMode): void {
  document.documentElement.dataset.theme = mode;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // 忽略持久化失败
  }
}

export function readLocale(): LocaleCode {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) === 'en-US' ? 'en-US' : 'zh-CN';
  } catch {
    return 'zh-CN';
  }
}

export function applyLocale(locale: LocaleCode): void {
  document.documentElement.lang = locale;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // 忽略持久化失败
  }
}
