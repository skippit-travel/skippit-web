import { format } from 'utils/date';
import { Backend, ajaxService } from 'actions';
import { useState, useEffect, useCallback } from 'react';

function handleSynced(insertedAt) {
  if (insertedAt === null || insertedAt === undefined || insertedAt === '') return 'Never synced';
  return format(new Date(insertedAt), 'dd/MM/yyyy h:mm aaa');
}

export default function useNausysSync() {
  const [nausysSync, setNausysSync] = useState({ commons: null, yachts: null });

  const doSync = useCallback(type => {
    ajaxService.post(Backend.CMS_NAUSYS_SYNC_TYPE(type)).then(res =>
      setNausysSync(state => ({
        ...state,
        [type]: handleSynced(res.data.insertedAt),
      }))
    );
  }, []);

  useEffect(() => {
    ajaxService.get(Backend.CMS_NAUSYS_SYNC).then(res =>
      setNausysSync({
        commons: handleSynced(res.data.commons),
        yachts: handleSynced(res.data.yachts),
      })
    );
  }, []);

  return [nausysSync, () => doSync('commons'), () => doSync('yachts')];
}
