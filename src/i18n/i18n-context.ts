import React from 'react';

export type I18nContextDef = {
  locale: string | null;
  t: (key: string, params?: any) => string;
  setLocale: (locale: string) => void;
};

export const InitialI18n: I18nContextDef = {
  locale: null,
  t: str => str,
  setLocale: () => {},
};

const I18nContext = React.createContext(InitialI18n);
export default I18nContext;
