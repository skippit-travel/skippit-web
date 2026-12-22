import useSWR from 'swr';
import { useParams } from 'next/navigation';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import type { ListingSkipperDef } from 'utils/shapes/product/skipper-def';
import AdminSkipperListing from 'components/cms/listings/admin-skipper-listing';

const AdminListingsSkipperPage = () => {
  const { t } = useI18n();
  const params = useParams();
  const { data: skipper, mutate } = useSWR<ListingSkipperDef>(typeof params?.id === 'string' ? paths.adminListingsSkipper(params.id) : null);

  const changeStatus = async (id: number, status: string) => {
    await api.put(paths.adminListingsSkipperStatus(id), null, { params: { status } }).finally(() => mutate());
  };

  const reject = async (id: number, reason: string) => {
    await api.put(paths.adminListingsSkipperReject(id), { reason }).finally(() => mutate());
  };

  return (
    <LayoutCms title={skipper?.name || t('AdminSkipperListing.title')}>
      {skipper && <AdminSkipperListing skipper={skipper} changeStatus={changeStatus} reject={reject} />}
    </LayoutCms>
  );
};

export default withAuth(AdminListingsSkipperPage, [Permission.ADMIN]);
