import { createContext, useContext } from 'react';
import Polyglot from 'node-polyglot';
import { format, type Locale } from 'date-fns';
import { el } from 'react-day-picker/locale/el';
import { enUS } from 'react-day-picker/locale/en-US';
import greek from 'i18n/lang/i18n.el';
import english from 'i18n/lang/i18n.en';

export type Language = 'en' | 'el';

function createI18n(locale: Language, phrases: Record<string, string>, numberLocale: string, dateLocale: Locale) {
  const polyglot = new Polyglot({ locale, phrases });
  return {
    locale,
    dateLocale,
    t: polyglot.t.bind(polyglot),
    formatDate: (date: Date, pattern: string) => format(date, pattern, { locale: dateLocale }),
    formatCurrency: (value: number, options?: Intl.NumberFormatOptions) =>
      new Intl.NumberFormat(numberLocale, { style: 'currency', currency: 'EUR', ...options }).format(value),
  };
}

type I18n = ReturnType<typeof createI18n>;
export type Translate = I18n['t'];
export type FormatDate = I18n['formatDate'];
export type FormatCurrency = I18n['formatCurrency'];

const languages = {
  en: createI18n('en', english, 'en-US', enUS),
  el: createI18n('el', { ...english, ...greek }, 'el-GR', el),
};

const I18nContext = createContext(languages.en);

export const I18nProvider = I18nContext.Provider;

export const getI18n = (locale?: string) => (locale === 'el' ? languages.el : languages.en);

export default function useI18n() {
  return useContext(I18nContext);
}
