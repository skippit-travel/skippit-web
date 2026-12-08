import useSWR from 'swr';
import useDraft from 'hooks/useDraft';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import QualificationsTable from 'components/cms/QualificationsTable';
import { EmptyQualificationRow, QualificationTableRowDef } from 'utils/shapes/commons/QualificationDef';

const AdminQualificationsPage = () => {
  const { data = [], mutate } = useSWR<QualificationTableRowDef[]>(paths.adminQualifications);
  const [qualifications, setQualifications, resetDraft] = useDraft(data);

  function addRow() {
    setQualifications(state => [EmptyQualificationRow, ...state]);
  }

  function onSave() {
    const editedLicences = qualifications
      .filter(licence => licence.edited)
      .map(({ edited, ...licence }) => licence);
    api.put<QualificationTableRowDef[]>(paths.adminQualifications, editedLicences)
      .then(res => mutate(res.data, { revalidate: false }))
      .then(resetDraft);
  }

  return (
    <LayoutCms>
      <QualificationsTable
        qualifications={qualifications}
        addRow={addRow}
        onSave={onSave}
        setQualifications={setQualifications}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminQualificationsPage, [Permission.ADMIN]);
