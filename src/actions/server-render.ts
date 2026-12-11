import type { NextPageContext } from 'next';
import type { ParsedUrlQuery } from 'querystring';
import { unstable_serialize } from 'swr';
import { unstable_serialize as serializePages } from 'swr/infinite';
import type { ApiKey } from 'actions/api';
import { getI18n, type Language } from 'i18n/use-i18n';
import { toSearchParams } from 'utils/url-helpers';
import { getServerApiUrl } from 'utils/server-config';
import { isMissing } from 'utils/vars/commons/http';

const TIMEOUT_MS = 3000;

type PublicData = { key: ApiKey; paged?: boolean; optional?: boolean };

class BackendError extends Error {
  constructor(readonly status: number) {
    super(`the backend answered ${status}`);
  }
}

// Not backendClient: the server renders for every visitor at once, so it never holds or sends anyone's session.
export async function fetchPublic<T>(key: ApiKey): Promise<T> {
  const [path, query = {}] = typeof key === 'string' ? [key] : key;
  const res = await fetch(new URL(`${path}?${toSearchParams(query)}`, getServerApiUrl()), { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new BackendError(res.status);
  return res.json();
}

export function serverRender(getData: (query: ParsedUrlQuery, locale: Language) => PublicData[], { required = false } = {}) {
  return async ({ query, locale, asPath, res }: NextPageContext) => {
    const fallback: Record<string, unknown> = {};
    if (typeof window !== 'undefined') return { fallback };
    try {
      await Promise.all(
        getData(query, getI18n(locale).locale).map(async ({ key, paged, optional }) => {
          try {
            const data = await fetchPublic(key);
            if (paged) fallback[serializePages(() => key)] = [data];
            else fallback[unstable_serialize(key)] = data;
          } catch (error) {
            if (!optional) throw error;
            console.error(`Server render skipped optional data of ${asPath}:`, error);
          }
        })
      );
      return { fallback };
    } catch (error) {
      const missing = error instanceof BackendError && isMissing(error.status);
      if (!missing) console.error(`Server render could not load the data of ${asPath}:`, error);
      if (required && res) res.statusCode = missing ? 404 : 503;
      return { fallback: {} };
    }
  };
}
