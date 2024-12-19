import { useCallback } from 'react';
import { AxiosResponse } from 'axios';
import { Backend, ajaxService } from 'actions';
import { extractExif } from 'utils/media-utils';
import { UploadType } from 'utils/vars/commons/file-vars';

type UploadProps = {
  owner?: number,
  uploadType: UploadType,
  files: File[]
};

type ReturnProps = {
  onUpload: (props: UploadProps) => Promise<AxiosResponse<any, any>>[];
  onDelete: (id: number) => Promise<AxiosResponse<any, any>>;
};

export default function useUpload(): ReturnProps {
  const onUpload = useCallback(({ owner, uploadType, files }: UploadProps) => {
    return files.map(async file => {
      const exif: any = await extractExif(file);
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
      return await ajaxService.post(Backend.MEDIA, formData, config);
    });
  }, []);

  const onDelete = useCallback((id: number) => {
    return ajaxService.delete(Backend.MEDIA, id);
  }, []);

  return {
    onUpload,
    onDelete,
  };
}
