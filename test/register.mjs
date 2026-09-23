// Registers the module hooks used by `yarn test`.
import { register } from 'node:module';
register('./alias-hooks.mjs', import.meta.url);
