import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import React, { useState, useEffect } from 'react';
import LayoutCms from 'components/layout/cms/LayoutCms';
import SkippersTable from 'components/cms/listings/SkippersTable';

const AdminListingsSkippersPage = () => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_LISTINGS_SKIPPERS)
      .then(res => setProfiles(res.data));
  }, []);

  function onStatus(id, status) {
    const params = { id, status };
    ajaxService.put(Backend.ADMIN_LISTINGS_SKIPPERS, null, { params })
      .then(res => setProfiles(state => state.map(prof => (prof.id === res.data.id ? res.data : prof))));
  }

  return (
    <LayoutCms>
      <SkippersTable
        profiles={profiles}
        onStatus={onStatus}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminListingsSkippersPage, [Permission.ADMIN]);
