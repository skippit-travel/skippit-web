import ROUTES from 'utils/vars/routes';

const BASE = 'http://return-path.invalid';

/**
 * The normalized path when the value is a path on this site, otherwise null. Rejects absolute
 * and protocol-relative URLs, backslashes, control characters, non-string values (for example a
 * repeated `redirect` query parameter) and paths such as `/..//evil.test` that normalize to a
 * protocol-relative URL, so a crafted login link cannot send the user to another site.
 * Next route patterns such as `/listings/[id]` are paths.
 */
export function safeLocalPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/')) return null;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return null;
  try {
    const url = new URL(value, BASE);
    const path = `${url.pathname}${url.search}${url.hash}`;
    return url.origin === BASE && !path.startsWith('//') ? path : null;
  } catch {
    return null;
  }
}

export function getRedirect(routerQuery, fallback = ROUTES.HOME) {
  const { redirect, ...query} = routerQuery;
  const pathname = safeLocalPath(redirect);
  if (pathname) {
    return { pathname, query };
  } else {
    return fallback;
  }
}

export function doRedirect(router, fallback = ROUTES.HOME) {
  const { redirect, from, ...query} = router.query;
  const pathname = safeLocalPath(redirect);
  if (pathname) {
    router.replace({ pathname, query });
  } else {
    router.replace(fallback);
  }
}
