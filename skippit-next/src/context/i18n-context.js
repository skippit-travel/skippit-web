import React from 'react';
import { Globals } from 'utils';

const I18nContext = React.createContext({
  locale: Globals.LOCALES.en,
  t: () => {},
  setLocale: () => {},
});

export default I18nContext;
