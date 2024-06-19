import ROUTES from 'utils/vars/routes';

export function getRedirect(routerQuery, fallback = ROUTES.HOME) {
  const { redirect, ...query} = routerQuery;
  if (redirect) {
    return { pathname: redirect, query };
  } else {
    return fallback;
  }
}

export function doRedirect(router, fallback = ROUTES.HOME) {
  const { redirect, from, ...query} = router.query;
  if (redirect) {
    router.replace({ pathname: redirect, query });
  } else {
    router.replace(fallback);
  }
}