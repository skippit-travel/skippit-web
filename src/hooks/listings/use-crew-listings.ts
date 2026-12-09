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

  const confirm = (message: string) => showConfirmationModal({ message }).then(() => true, () => false);

  const onChangeStatus = async (id: number, status: Status) => {
    if (!(await confirm(t(`useCrewListings.${status}.message`)))) return;
    await api.put(paths.businessSkipperStatus(id), { status });
    await mutate();
  };

  const onDelete = async (id: number) => {
    if (!(await confirm(t('useCrewListings.delete.message')))) return;
    await api.del(paths.businessSkipper(id));
    await mutate();
  };

  return { crews, isLoading, onChangeStatus, onDelete };
}
