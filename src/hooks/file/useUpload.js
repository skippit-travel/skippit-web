import { Backend, ajaxService } from 'actions';

export default function useUpload() {
  function onUpload({ uploadType, files }) {
    return files.map(file => {
      const formData = new FormData();
      formData.append('uploadType', uploadType);
      formData.append('file', file);
      return ajaxService.post(Backend.MEDIA, formData);
    });
  }

  function onDelete(id) {
    return ajaxService.delete(Backend.MEDIA, id);
  }

  return {
    onUpload,
    onDelete,
  };
}
