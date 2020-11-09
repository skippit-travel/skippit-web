import React from 'react';
import { Permission, withAuth } from 'auth';
import LayoutCms from 'components/layout/cms/LayoutCms';

const CmsDashboard = () => (
  <LayoutCms>
    Your Dashboard
  </LayoutCms>
);

export default withAuth(CmsDashboard, [Permission.ADMIN_AUTHORITY]);
