import React, { useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreaGroupsTable from 'components/cms/AreaGroupsTable';

const AreaGroupsPage = () => {
  const [areaGroups, setAreaGroups] = useState([]);

  const addRow = useCallback(() => setAreaGroups(state => [{ status: 'ACTIVE' }, ...state]), [setAreaGroups]);
  const onSave = useCallback(() => ajaxService.put(Backend.AREA_GROUPS, areaGroups), [areaGroups]);

  useEffect(() => {
    ajaxService.get(Backend.AREA_GROUPS)
      .then(res => setAreaGroups(res.data));
  }, []);

  return (
    <LayoutCms>
      <AreaGroupsTable
        areaGroups={areaGroups}
        setAreaGroups={setAreaGroups}
        addRow={addRow}
        onSave={onSave}
      />
    </LayoutCms>
  );
};

export default withAuth(AreaGroupsPage, [Permission.ADMIN_AUTHORITY]);
