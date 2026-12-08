import useI18n from 'i18n/useI18n';
import { Backend, ajaxService } from 'actions';
import Status from 'utils/vars/commons/Status';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { useState, useEffect } from 'react';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import { transformCrewListings } from 'utils/transform/transform-crew-listing';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

type ReturnProps = {
  crews: SkipperTeaserDef[];
  onChangeStatus: (id: number, status: Status) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export default function useCrewListings(): ReturnProps {
  const { t } = useI18n();
  const [crews, setCrews] = useState<SkipperTeaserDef[]>([]);

  useEffect(() => {
    let mounted = true;
    ajaxService.get(Backend.BUSINESS_LISTINGS_SKIPPERS).then(res => mounted && setCrews(transformCrewListings(res.data.content)));
    return () => {
      mounted = false;
    };
  }, []);

  const onChangeStatus = async (id: number, status: Status) => {
    await showConfirmationModal({
      message: t(`useCrewListings.${status}.message`),
      confirmLabel: t('useCrewListings.confirm'),
      cancelLabel: t('useCrewListings.cancel'),
    });
    const res = await ajaxService.put(Backend.BUSINESS_LISTINGS_SKIPPERS_STATUS(id), { status });
    if (res.status !== HttpResponseCode.OK) return;

    setCrews(state => state.map(crew => (crew.id === id ? { ...crew, status } : crew)));
  };

  const onDelete = async (id: number) => {
    await showConfirmationModal({
      message: t('useCrewListings.delete.message'),
      confirmLabel: t('useCrewListings.confirm'),
      cancelLabel: t('useCrewListings.cancel'),
    });
    await ajaxService.delete(Backend.BUSINESS_LISTINGS_SKIPPERS_ID(id));
    setCrews(state => state.filter(crew => crew.id !== id));
  };

  return { crews, onChangeStatus, onDelete };
}
