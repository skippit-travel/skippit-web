import React, { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import QualificationsTable from 'components/cms/QualificationsTable';

const LicencesPage = () => {
  const { t } = useI18n();
  const [qualifications, setQualifications] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_QUALIFICATIONS)
      .then(res => setQualifications(res.data));
  }, []);

  function addRow() {
    setQualifications(state => [{ status: 'ACTIVE', edited: true }, ...state]);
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
        t={t}
      />
    </LayoutCms>
  );
};

export default withAuth(LicencesPage, [Permission.ADMIN]);
