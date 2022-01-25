import React, { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import NewsletterTable from 'components/cms/NewsletterTable';

const ProfilesPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.NEWSLETTER)
      .then(res => setData(res.data));
  }, []);

  return (
    <LayoutCms>
      <NewsletterTable
        data={data}
      />
    </LayoutCms>
  );
};

export default withAuth(ProfilesPage, [Permission.ADMIN]);
