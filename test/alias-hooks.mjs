// Test-only module hooks: resolve the app's bare imports (utils/..., auth/...) to src/ and stub UI-only modules.
import { existsSync } from 'node:fs';
const src = new URL('../src/', import.meta.url);
const stubs = { 'components/general/loading': 'export const loadingService = { show() {}, hide() {} };' };
export async function resolve(specifier, context, next) {
  if (stubs[specifier]) return { url: `stub:${specifier}`, shortCircuit: true };
  const root = specifier.split('/')[0];
  const relative = specifier.startsWith('.') && context.parentURL?.startsWith(src.href);
  if (relative || ['utils', 'auth', 'actions', 'components'].includes(root)) {
    const base = relative ? new URL(specifier, context.parentURL) : new URL(specifier, src);
    if (relative && /\.(m?js|tsx?)$/.test(specifier)) return next(specifier, context);
    for (const suffix of ['.js', '.ts', '.tsx', '/index.js', '/index.ts']) {
      const file = new URL(base.href + suffix);
      if (existsSync(file)) return { url: file.href, shortCircuit: true, format: suffix.includes('ts') ? 'module-typescript' : 'module' };
    }
  }
  return next(specifier, context);
}
export async function load(url, context, next) {
  if (url.startsWith('stub:')) return { format: 'module', source: stubs[url.slice(5)], shortCircuit: true };
  return next(url, context);
}
