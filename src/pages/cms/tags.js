import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import TagsTable from 'components/cms/TagsTable';

const TagsPage = () => {
  const { t } = useI18n();
  const [tags, setTags] = useState([]);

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
        t={t}
      />
    </LayoutCms>
  );
};

export default withAuth(TagsPage, [Permission.ADMIN]);
