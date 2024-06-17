import useI18n from 'i18n/useI18n';
import { HttpStatusCode } from 'axios';
import { Backend, ajaxService } from 'actions';
import {useState, useEffect, useCallback} from 'react';
import { transformCrewListings } from 'utils/transform/transform-crew-listing';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

export default function useCrewListings() {
  const { t } = useI18n();
  const [crews, setCrews] = useState([]);

  useEffect(() => {
    let mounted = true;
    ajaxService.get(Backend.BUSINESS_LISTINGS_SKIPPERS)
      .then(res => mounted && setCrews(transformCrewListings(res.data.content)));
    return () => {
      mounted = false;
    }
  }, []);

  const onChangeStatus = useCallback(async (id, status) => {
    await showConfirmationModal({
      message: t(`useCrewListings.${status}.message`),
      confirmLabel: t('useCrewListings.confirm'),
      cancelLabel: t('useCrewListings.cancel'),
    })
    const res = await ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_STATUS(id), { status });
    if (res.status !== HttpStatusCode.Ok) return;

    setCrews(state => state.map(crew => {
      if (crew.id === id) {
        crew.status = status;
      }
      return crew;
    }));
  }, [t]);

  const onDelete = useCallback(async id => {
    await showConfirmationModal({
      message: t('useCrewListings.delete.message'),
      confirmLabel: t('useCrewListings.confirm'),
      cancelLabel: t('useCrewListings.cancel'),
    })
    await ajaxService.delete(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id));
    setCrews(state => state.filter(crew => crew.id !== id));
  }, [t]);

  return { crews, onChangeStatus, onDelete };
}