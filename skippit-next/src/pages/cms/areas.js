import React, { useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { ajaxService, Backend } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreasTable from 'components/cms/AreasTable';

const AreasPage = () => {
  const { t } = useI18n();
  const [areas, setAreas] = useState([]);
  const [areaGroups, setAreaGroups] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_AREA_GROUPS)
      .then(res => setAreaGroups(res.data.map(ag => ({ value: ag.id, label: t(ag.code) }))));
    ajaxService.get(Backend.AREAS).then(res => setAreas(res.data));
  }, [setAreaGroups, setAreas, t]);

  const addRow = useCallback(() => setAreas(state => [{ status: 'ACTIVE' }, ...state]), [setAreas]);
  const onSave = useCallback(() => ajaxService.put(Backend.AREAS, areas), [areas]);
  return (
    <LayoutCms>
      <AreasTable
        areas={areas}
        areaGroups={areaGroups}
        setAreas={setAreas}
        addRow={addRow}
        onSave={onSave}
        t={t}
      />
    </LayoutCms>
  );
};

export default withAuth(AreasPage, [Permission.ADMIN_AUTHORITY]);
