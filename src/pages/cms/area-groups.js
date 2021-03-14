import React, { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreaGroupsTable from 'components/cms/AreaGroupsTable';

const AreaGroupsPage = () => {
  const [areaGroups, setAreaGroups] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.AREA_GROUPS)
      .then(res => setAreaGroups(res.data));
  }, []);

  function addRow() {
    setAreaGroups(state => [{ status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedAreaGroups = areaGroups
      .filter(areaGroup => areaGroup.edited)
      .map(({ edited, ...areaGroup }) => areaGroup);
    ajaxService.put(Backend.AREA_GROUPS, editedAreaGroups)
      .then(res => setAreaGroups(res.data));
  }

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
