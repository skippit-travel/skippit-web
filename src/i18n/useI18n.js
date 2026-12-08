import Polyglot from 'node-polyglot';
import phrases from 'i18n/lang/i18n.en.js';

const polyglot = new Polyglot({ locale: 'en', phrases });
const i18n = { locale: 'en', t: polyglot.t.bind(polyglot) };

export default function useI18n() {
  return i18n;
}
