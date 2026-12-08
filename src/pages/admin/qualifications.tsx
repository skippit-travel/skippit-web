import { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import QualificationsTable from 'components/cms/QualificationsTable';
import { EmptyQualificationRow, QualificationTableRowDef } from 'utils/shapes/commons/QualificationDef';

const AdminQualificationsPage = () => {
  const [qualifications, setQualifications] = useState<QualificationTableRowDef[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_QUALIFICATIONS)
      .then(res => setQualifications(res.data));
  }, []);

  function addRow() {
    setQualifications(state => [EmptyQualificationRow, ...state]);
  }

  function onSave() {
    const editedLicences = qualifications
      .filter(licence => licence.edited)
      .map(({ edited, ...licence }) => licence);
    ajaxService.put(Backend.CMS_QUALIFICATIONS, editedLicences)
      .then(res => setQualifications(res.data));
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
