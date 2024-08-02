import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ajaxService, Backend } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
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

  return (
    <LayoutCms>
      {skipper && <AdminSkipperListing skipper={skipper} />}
    </LayoutCms>
  )
};

export default AdminListingsSkipperPage;