import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreasTable from 'components/cms/AreasTable';

const AreasPage = () => {
  const { t } = useI18n();
  const [areas, setAreas] = useState([]);
  const [areaGroups, setAreaGroups] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_AREA_GROUPS)
      .then(res => setAreaGroups(res.data.map(ag => ({ value: ag.id, label: t(ag.code) }))));
    ajaxService.get(Backend.AREAS)
      .then(res => setAreas(res.data));
  }, [setAreaGroups, setAreas, t]);

  function addRow() {
    setAreas(state => [{ isPort: false, status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedAreas = areas
      .filter(area => area.edited)
      .map(({ edited, ...area }) => area);
    ajaxService.put(Backend.AREAS, editedAreas)
      .then(res => setAreas(res.data));
  }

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

export default withAuth(AreasPage, [Permission.ADMIN]);
