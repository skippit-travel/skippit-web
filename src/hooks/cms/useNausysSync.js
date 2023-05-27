import { useState, useEffect, useCallback } from 'react';
import { format } from 'utils/date';
import { Backend, ajaxService } from 'actions';

function handleResponse(res) {
  if (res === null || res === undefined || res === '') return 'Never synced';
  return format(new Date(res.insertedAt), 'dd/MM/yyyy h:mm aaa');
}

export default function useNausysSync() {
  const [nausysSync, setNausysSync] = useState(null);

  const doSync = useCallback(() => {
    ajaxService.post(Backend.CMS_NAUSYS_SYNC)
      .then(res => setNausysSync(handleResponse(res.data)));
  }, []);

  useEffect(() => {
    ajaxService.get(Backend.CMS_NAUSYS_SYNC)
      .then(res => setNausysSync(handleResponse(res.data)));
  }, []);

  return [nausysSync, doSync]
}