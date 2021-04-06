import { Backend, ajaxService } from 'actions';

export default function useUpload() {
  function onUpload({ uploadType, owner, ownerType, files }) {
    const formData = new FormData();
    formData.append('uploadType', uploadType);
    formData.append('ownerType', ownerType);
    if (owner) formData.append('owner', owner);
    files.forEach(file => formData.append('files', file));
    return ajaxService.post(Backend.MEDIA, formData);
  }

  function onDelete(id) {
    return ajaxService.delete(Backend.MEDIA, id);
  }

  return {
    onUpload,
    onDelete,
  };
}
