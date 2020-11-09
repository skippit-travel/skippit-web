import PolyglotDecorator from './decorators/PolyglotDecorator';
import GlobalStylesDecorator from './decorators/GlobalStylesDecorator';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
}

export const decorators = [
  PolyglotDecorator,
  GlobalStylesDecorator
];