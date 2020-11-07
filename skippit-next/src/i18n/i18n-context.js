import React from 'react';

export const InitialI18n = {
  locale: null,
  t: () => {},
  setLocale: () => {},
};

const I18nContext = React.createContext(InitialI18n);
export default I18nContext;
