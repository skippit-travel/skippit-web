import { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import TagsTable from 'components/cms/TagsTable';
import LayoutCms from 'components/layout/cms/LayoutCms';

const TagsPage = () => {
  const [tags, setTags] = useState<any[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_TAGS)
      .then(res => setTags(res.data));
  }, []);

  function addRow() {
    setTags(state => [{ status: 'ACTIVE', edited: true }, ...state]);
  }

  function onSave() {
    const editedTags = tags
      .filter(tag => tag.edited)
      .map(({ edited, ...tag }) => tag);
    ajaxService.put(Backend.CMS_TAGS, editedTags)
      .then(res => setTags(res.data));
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
