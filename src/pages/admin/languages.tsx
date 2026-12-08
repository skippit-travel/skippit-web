import useSWR from 'swr';
import useDraft from 'hooks/useDraft';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import LanguagesTable from 'components/cms/LanguagesTable';
import { EmptyLanguageRow, LanguageTableRowDef } from 'utils/shapes/commons/LanguageDef';

const LanguagesPage = () => {
  const { data = [], mutate } = useSWR<LanguageTableRowDef[]>(paths.adminLanguages);
  const [languages, setLanguages, resetDraft] = useDraft(data);

  function addRow() {
    setLanguages(state => [EmptyLanguageRow, ...state]);
  }

  function onSave() {
    const editedLanguages = languages
      .filter(area => area.edited)
      .map(({ edited, ...area }) => area);
    api.put<LanguageTableRowDef[]>(paths.adminLanguages, editedLanguages)
      .then(res => mutate(res.data, { revalidate: false }))
      .then(resetDraft);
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
