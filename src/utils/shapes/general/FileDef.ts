import { UploadType } from 'utils/vars/commons/file-vars';

type FileDef = {
  filename: string;
  alt?: string;
  uploadType: UploadType;
};

export default FileDef;