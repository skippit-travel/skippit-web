import React, { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import ProfilesTable from 'components/cms/ProfilesTable';

const ProfilesPage = () => {
  const { t } = useI18n();
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_PROFILES)
      .then(res => setProfiles(res.data));
  }, []);

  function onStatus(id, status) {
    const params = { id, status };
    ajaxService.put(Backend.CMS_PROFILES, null, { params })
      .then(res => setProfiles(state => state.map(prof => (prof.id === res.data.id ? res.data : prof))));
  }

  return (
    <LayoutCms>
      <ProfilesTable
        profiles={profiles}
        onStatus={onStatus}
        t={t}
      />
    </LayoutCms>
  );
};

export default withAuth(ProfilesPage, [Permission.ADMIN]);
