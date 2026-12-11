import { useState } from 'react';
import useSWR from 'swr';
import { format } from 'utils/date';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { useNotification } from 'components/general/notification';
import useI18n, { type Translate } from 'i18n/use-i18n';
import type * as Api from 'utils/shapes/api-types';

type SyncDates = Api.LastNausysSyncDto;
type SyncType = keyof SyncDates;

function handleSynced(t: Translate, insertedAt?: string | null) {
  if (!insertedAt) return t('admin.dashboard.never');
  return format(new Date(insertedAt), 'dd/MM/yyyy h:mm aaa');
}

export default function useNausysSync() {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const [syncing, setSyncing] = useState<SyncType>();
  const { data, mutate } = useSWR<SyncDates>(paths.adminNausysSync);
  const nausysSync = data ? { commons: handleSynced(t, data.commons), yachts: handleSynced(t, data.yachts) } : { commons: null, yachts: null };

  const doSync = async (type: SyncType) => {
    setSyncing(type);
    try {
      await api.post(paths.adminNausysSyncType(type));
    } catch {
      notifyError('admin.dashboard.sync.failed');
    }
    await mutate();
    setSyncing(undefined);
  };

  return { nausysSync, syncing, doSync };
}
