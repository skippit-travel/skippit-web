import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import { transformCrewListings, type CrewListingTeaserDef } from 'utils/transform/transform-crew-listing';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';

export default function useCrewListings() {
  const { t } = useI18n();
  const { data, isLoading, mutate } = useSWR<Page<CrewListingTeaserDef>>(paths.businessSkippers);
  const crews = transformCrewListings(data?.content ?? []);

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

  return { crews, isLoading, onChangeStatus, onDelete };
}
