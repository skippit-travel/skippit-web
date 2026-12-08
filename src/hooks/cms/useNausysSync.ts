import useSWR from 'swr';
import { format } from 'utils/date';
import api from 'actions/api';
import { paths } from 'actions/paths';

type SyncDates = { commons?: string | null; yachts?: string | null };
type SyncType = keyof SyncDates;

function handleSynced(insertedAt?: string | null) {
  if (insertedAt === null || insertedAt === undefined || insertedAt === '') return 'Never synced';
  return format(new Date(insertedAt), 'dd/MM/yyyy h:mm aaa');
}

export default function useNausysSync() {
  const { data, mutate } = useSWR<SyncDates>(paths.adminNausysSync);
  const nausysSync = data ? { commons: handleSynced(data.commons), yachts: handleSynced(data.yachts) } : { commons: null, yachts: null };

  const doSync = async (type: SyncType) => {
    await api.post(paths.adminNausysSyncType(type));
    await mutate();
  };

  return [nausysSync, () => doSync('commons'), () => doSync('yachts')] as const;
}
