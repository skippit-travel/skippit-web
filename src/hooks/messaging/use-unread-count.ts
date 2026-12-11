import useSWR, { mutate } from 'swr';
import { unstable_serialize } from 'swr/infinite';
import { paths } from 'actions/paths';
import { getPageKey } from 'hooks/use-pages';

export const conversationsRefresh = { refreshInterval: 30_000, revalidateOnFocus: true };

export function refreshConversations() {
  mutate(paths.conversationsUnreadCount);
  mutate(unstable_serialize(index => getPageKey(paths.conversations, {}, index)));
}

export default function useUnreadCount(isAuthenticated: boolean) {
  const { data } = useSWR<number>(isAuthenticated ? paths.conversationsUnreadCount : null, { ...conversationsRefresh, fallbackData: 0 });
  return data ?? 0;
}
