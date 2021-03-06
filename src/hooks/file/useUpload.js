import { Backend, ajaxService } from 'actions';

export default function useUpload() {
  function onUpload({ uploadType, owner, ownerType, files }) {
    const formData = new FormData();
    formData.append('uploadType', uploadType);
    formData.append('ownerType', ownerType);
    if (owner) formData.append('owner', owner);
    files.forEach(file => formData.append('files', file));
    return ajaxService.post(Backend.MEDIA_UPLOAD, formData);
  }

  function onDelete(id) {
    return ajaxService.delete(Backend.MEDIA_UPLOAD, id);
  }

  return {
    onUpload,
    onDelete,
  };
}
