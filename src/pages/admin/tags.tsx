import useSWR from 'swr';
import useDraft from 'hooks/useDraft';
import { Permission, withAuth } from 'auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import TagsTable from 'components/cms/TagsTable';
import LayoutCms from 'components/layout/cms/LayoutCms';

const TagsPage = () => {
  const { data = [], mutate } = useSWR<any[]>(paths.adminTags);
  const [tags, setTags, resetDraft] = useDraft(data);

  function addRow() {
    setTags(state => [{ status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedTags = tags
      .filter(tag => tag.edited)
      .map(({ edited, ...tag }) => tag);
    api.put<typeof data>(paths.adminTags, editedTags)
      .then(res => mutate(res.data, { revalidate: false }))
      .then(resetDraft);
  }

  return (
    <LayoutCms>
      <TagsTable
        tags={tags}
        setTags={setTags}
        addRow={addRow}
        onSave={onSave}
      />
    </LayoutCms>
  );
};

export default withAuth(TagsPage, [Permission.ADMIN]);
