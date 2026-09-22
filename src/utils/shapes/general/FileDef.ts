import { UploadType } from 'utils/vars/commons/file-vars';

type FileDef = {
  id: number;
  filename: string;
  url: string;
  alt?: string;
  uploadType: UploadType;
};

export default FileDef;