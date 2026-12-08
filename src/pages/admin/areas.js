import useSWR from 'swr';
import useDraft from 'hooks/useDraft';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreasTable from 'components/cms/AreasTable';

const AreasPage = () => {
  const { t } = useI18n();
  const { data: areaGroupData = [] } = useSWR(paths.commonsAreaGroups);
  const { data = [], mutate } = useSWR(paths.adminAreas);
  const [areas, setAreas, resetDraft] = useDraft(data);
  const areaGroups = areaGroupData.map(ag => ({ value: ag.id, label: t(ag.code) }));

  function addRow() {
    setAreas(state => [{ isPort: false, status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedAreas = areas
      .filter(area => area.edited)
      .map(({ edited, ...area }) => area);
    api.put(paths.adminAreas, editedAreas)
      .then(res => mutate(res.data, { revalidate: false }))
      .then(resetDraft);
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
