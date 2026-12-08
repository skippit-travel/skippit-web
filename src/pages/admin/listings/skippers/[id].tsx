import useSWR from 'swr';
import { useParams } from 'next/navigation';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import type { ListingSkipperDef } from 'utils/shapes/product/SkipperDef';
import AdminSkipperListing from 'components/cms/listings/AdminSkipperListing';

const AdminListingsSkipperPage = () => {
  const params = useParams();
  const { data: skipper, mutate } = useSWR<ListingSkipperDef>(typeof params?.id === 'string' ? paths.adminListingsSkipper(params.id) : null);

  const changeStatus = async (id: number, status: string) => {
    await api.put(paths.adminListingsSkippers, null, { params: { id, status } });
    await mutate();
  };

  return <LayoutCms>{skipper && <AdminSkipperListing skipper={skipper} changeStatus={changeStatus} />}</LayoutCms>;
};

export default withAuth(AdminListingsSkipperPage, [Permission.ADMIN]);
