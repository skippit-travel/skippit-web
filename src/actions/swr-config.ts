import { Middleware, SWRConfiguration, unstable_serialize, useSWRConfig } from 'swr';
import { ApiKey, fetcher } from 'actions/api';
import { trackLoading } from 'components/general/loading/loading-store';

const showLoadingUntilFirstData: Middleware = useSWRNext => (key, fetch, config) => {
  const { cache } = useSWRConfig();
  const isServerRendered = Object.keys(config.fallback ?? {}).length > 0;
  const tracked: typeof fetch =
    fetch &&
    ((...args) => {
      const result = Promise.resolve(fetch(...args));
      if (isServerRendered || config.fallbackData !== undefined) return result;
      return cache.get(unstable_serialize(args[0]))?.data === undefined ? trackLoading(result) : result;
    });
  return useSWRNext(key, tracked, config);
};

export const swrConfig: SWRConfiguration = {
  fetcher: (key: ApiKey) => fetcher(key),
  use: [showLoadingUntilFirstData],
  revalidateOnFocus: false,
  shouldRetryOnError: false,
};
