import { ErrorCode, useDropzone, type DropzoneOptions, type FileRejection } from 'react-dropzone';
import { useNotification } from 'components/general/notification';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

type Options = Omit<DropzoneOptions, 'accept' | 'maxSize' | 'onDrop' | 'onDropRejected'>;

export default function useImageDropzone(options: Options) {
  const { notifyError } = useNotification();
  return useDropzone({
    ...options,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
    maxSize: MAX_IMAGE_BYTES,
    onDropRejected: rejections => notifyError(rejectionMessage(rejections)),
  });
}

function rejectionMessage(rejections: FileRejection[]) {
  const codes = rejections.flatMap(rejection => rejection.errors.map(error => error.code));
  if (codes.includes(ErrorCode.TooManyFiles)) return 'upload.rejected.count';
  if (codes.includes(ErrorCode.FileInvalidType)) return 'upload.rejected.type';
  return 'upload.rejected.size';
}
