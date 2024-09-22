import { useParams } from 'next/navigation';
import { ajaxService, Backend } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import AdminSkipperListing from 'components/cms/listings/AdminSkipperListing';

const AdminListingsSkipperPage = () => {
  const params = useParams();
  const [skipper, setSkipper] = useState();

  useEffect(() => {
    if (params?.id) {
      (async () => {
        const res = await ajaxService.get(Backend.ADMIN_LISTINGS_SKIPPERS_ID(params.id));
        setSkipper(res.data);
      })();
    }
  }, [params?.id]);

  const changeStatus = useCallback((id, status) => {
    const params = { id, status };
    ajaxService.put(Backend.ADMIN_LISTINGS_SKIPPERS, null, { params }).then(res => setSkipper(status => ({ ...status, status: res.data.status })));
  }, []);

  return <LayoutCms>{skipper && <AdminSkipperListing skipper={skipper} changeStatus={changeStatus} />}</LayoutCms>;
};

export default AdminListingsSkipperPage;
