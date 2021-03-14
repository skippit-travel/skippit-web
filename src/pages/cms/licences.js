import React, { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import LicencesTable from 'components/cms/LIcencesTable';

const LicencesPage = () => {
  const { t } = useI18n();
  const [licences, setLicences] = useState([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_LICENCES)
      .then(res => setLicences(res.data));
  }, []);

  function addRow() {
    setLicences(state => [{ status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedLicences = licences
      .filter(licence => licence.edited)
      .map(({ edited, ...licence }) => licence);
    ajaxService.put(Backend.CMS_LICENCES, editedLicences)
      .then(res => setLicences(res.data));
  }

  return (
    <LayoutCms>
      <LicencesTable
        licences={licences}
        addRow={addRow}
        onSave={onSave}
        setLicences={setLicences}
        t={t}
      />
    </LayoutCms>
  );
};

export default withAuth(LicencesPage, [Permission.ADMIN_AUTHORITY]);
