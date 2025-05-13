import { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import LanguagesTable from 'components/cms/LanguagesTable';
import { EmptyLanguageRow, LanguageTableRowDef } from 'utils/shapes/commons/LanguageDef';

const LanguagesPage = () => {
  const [languages, setLanguages] = useState<LanguageTableRowDef[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_LANGUAGES)
      .then(res => setLanguages(res.data));
  }, []);

  function addRow() {
    setLanguages(state => [EmptyLanguageRow, ...state]);
  }

  function onSave() {
    const editedLanguages = languages
      .filter(area => area.edited)
      .map(({ edited, ...area }) => area);
    ajaxService.put(Backend.CMS_LANGUAGES, editedLanguages)
      .then(res => setLanguages(res.data));
  }

  return (
    <LayoutCms>
      <LanguagesTable
        languages={languages}
        setLanguages={setLanguages}
        addRow={addRow}
        onSave={onSave}
      />
    </LayoutCms>
  );
};

export default withAuth(LanguagesPage, [Permission.ADMIN]);
