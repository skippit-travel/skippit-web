import { useState } from 'react';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { useNotification } from 'components/general/notification';
import useI18n, { type FormatDate, type Translate } from 'i18n/use-i18n';
import type * as Api from 'utils/shapes/api-types';

type SyncDates = Api.LastNausysSyncDto;
export type SyncType = keyof SyncDates;

function handleSynced(t: Translate, formatDate: FormatDate, insertedAt?: string | null) {
  if (!insertedAt) return t('admin.dashboard.never');
  return formatDate(new Date(insertedAt), 'dd/MM/yyyy h:mm aaa');
}

export default function useNausysSync() {
  const { t, formatDate } = useI18n();
  const { notifyError } = useNotification();
  const [syncing, setSyncing] = useState<SyncType>();
  const { data, mutate } = useSWR<SyncDates>(paths.adminNausysSync);
  const lastSync = (type: SyncType) => (data ? handleSynced(t, formatDate, data[type]) : null);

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

  return { lastSync, syncing, doSync };
}
