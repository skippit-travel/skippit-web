import type { NextPageContext } from 'next';
import type { ParsedUrlQuery } from 'querystring';
import { unstable_serialize } from 'swr';
import { unstable_serialize as serializePages } from 'swr/infinite';
import type { ApiKey } from 'actions/api';
import { toSearchParams } from 'utils/url-helpers';
import { getServerApiUrl } from 'utils/server-config';
import { HttpResponseCode } from 'utils/vars/commons/http';

const TIMEOUT_MS = 3000;

type PublicData = { key: ApiKey; paged?: boolean; required?: boolean };

class BackendError extends Error {
  constructor(readonly status: number) {
    super(`the backend answered ${status}`);
  }
}

// Not backendClient: the server renders for every visitor at once, so it never holds or sends anyone's session.
export async function fetchPublic<T>(key: ApiKey): Promise<T> {
  const [path, query = {}] = typeof key === 'string' ? [key] : key;
  const res = await fetch(`${getServerApiUrl()}${path}?${toSearchParams(query)}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new BackendError(res.status);
  return res.json();
}

const isMissing = (error: unknown) =>
  error instanceof BackendError && [HttpResponseCode.BAD_REQUEST, HttpResponseCode.NOT_FOUND].includes(error.status);

export function serverRender(getData: (query: ParsedUrlQuery) => PublicData[]) {
  return async ({ query, res }: NextPageContext) => {
    const fallback: Record<string, unknown> = {};
    if (typeof window !== 'undefined') return { fallback };
    await Promise.all(
      getData(query).map(async ({ key, paged, required }) => {
        try {
          const data = await fetchPublic(key);
          if (paged) fallback[serializePages(() => key)] = [data];
          else fallback[unstable_serialize(key)] = data;
        } catch (error) {
          const missing = isMissing(error);
          if (!missing) console.error(`Server render could not load ${unstable_serialize(key)}:`, error);
          if (required && res) res.statusCode = missing ? 404 : 503;
        }
      })
    );
    return { fallback };
  };
}
