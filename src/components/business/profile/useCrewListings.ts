import useSWR from 'swr';
import useI18n from 'i18n/useI18n';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/Status';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import { transformCrewListings } from 'utils/transform/transform-crew-listing';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

export default function useCrewListings() {
  const { t } = useI18n();
  const { data, mutate } = useSWR<Page<unknown>>(paths.businessSkippers);
  const crews: SkipperTeaserDef[] = transformCrewListings(data?.content ?? []);

  const onChangeStatus = async (id: number, status: Status) => {
    await showConfirmationModal({ message: t(`useCrewListings.${status}.message`) });
    await api.put(paths.businessSkipperStatus(id), { status });
    await mutate();
  };

  const onDelete = async (id: number) => {
    await showConfirmationModal({ message: t('useCrewListings.delete.message') });
    await api.del(paths.businessSkipper(id));
    await mutate();
  };

  return { crews, onChangeStatus, onDelete };
}
