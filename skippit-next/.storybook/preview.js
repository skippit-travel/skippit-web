import PolyglotDecorator from './decorators/polyglot-decorator';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
}

export const decorators = [
  PolyglotDecorator
];