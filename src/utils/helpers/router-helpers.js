import ROUTES from 'utils/vars/routes';

const BASE = 'http://return-path.invalid';

/**
 * The value when it is a path on this site, otherwise null. Rejects absolute and
 * protocol-relative URLs, backslashes, control characters and non-string values
 * (for example a repeated `redirect` query parameter), so a crafted login link cannot
 * send the user to another site. Next route patterns such as `/listings/[id]` are paths.
 */
export function safeLocalPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return null;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return null;
  try {
    return new URL(value, BASE).origin === BASE ? value : null;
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
