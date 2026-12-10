import api from 'actions/api';
import { paths } from 'actions/paths';
import { trackLoading } from 'components/general/loading/loading-store';
import { useNotification } from 'components/general/notification';
import { extractExif } from 'utils/media-utils';
import { UploadType } from 'utils/vars/commons/file-vars';
import type { ImageDef } from 'utils/shapes/general/image-shape';

type UploadProps = {
  owner?: number,
  uploadType: UploadType,
  files: File[],
  onUploaded: (image: ImageDef) => unknown,
};

export default function useUpload() {
  const { notifyError } = useNotification();

  const onUpload = ({ owner, uploadType, files, onUploaded }: UploadProps) => {
    files.forEach(async file => {
      const exif = await extractExif(file);
      const formData = new FormData();
      owner && formData.append('owner', String(owner));
      formData.append('uploadType', uploadType);
      formData.append('file', file);
      formData.append('meta', JSON.stringify({ orientation: exif.orientation }));
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };
      await trackLoading(api.post<ImageDef>(paths.media, formData, config))
        .then(res => onUploaded(res.data), () => notifyError('upload.failed'));
    });
  };

  const onDelete = (id: number, onDeleted: () => unknown) => {
    return api.del(`${paths.media}/${id}`).then(onDeleted, () => notifyError('upload.delete.failed'));
  };

  return {
    onUpload,
    onDelete,
  };
}
