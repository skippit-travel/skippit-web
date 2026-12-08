import useSWR from 'swr';
import useDraft from 'hooks/useDraft';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import AreaGroupsTable from 'components/cms/AreaGroupsTable';

const AreaGroupsPage = () => {
  const { data = [], mutate } = useSWR(paths.adminAreaGroups);
  const [areaGroups, setAreaGroups, resetDraft] = useDraft(data);

  function addRow() {
    setAreaGroups(state => [{ status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedAreaGroups = areaGroups
      .filter(areaGroup => areaGroup.edited)
      .map(({ edited, ...areaGroup }) => areaGroup);
    api.put(paths.adminAreaGroups, editedAreaGroups)
      .then(res => mutate(res.data, { revalidate: false }))
      .then(resetDraft);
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

export default withAuth(AreaGroupsPage, [Permission.ADMIN]);
