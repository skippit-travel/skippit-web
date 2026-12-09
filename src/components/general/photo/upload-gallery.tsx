import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, X } from 'lucide-react';
import { ImageDef } from 'utils/shapes/general/image-shape';

type Props = {
  values: ImageDef[];
  onUpload: (files: File[]) => void;
  onDelete: (id: number) => void;
  disableEditing?: boolean;
};

const UploadGallery = ({ values, onUpload, onDelete, disableEditing = false }: Props) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
    onDrop: onUpload,
  });
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-3 font-sans">
      {values.map((photo, index) => (
        <div key={photo.id} className="relative aspect-square overflow-hidden rounded-control bg-tint">
          <Image fill sizes="160px" alt={t('UploadGallery.alt', { index: index + 1 })} src={photo.small} className="object-cover" />
          {!disableEditing && (
            <button
              type="button"
              onClick={() => onDelete(photo.id)}
              aria-label={t('UploadGallery.delete', { index: index + 1 })}
              className="absolute top-1.5 right-1.5 flex size-8 cursor-pointer items-center justify-center rounded-full border-0 bg-ink/70 text-white hover:bg-danger"
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>
      ))}
      {!disableEditing && (
        <div
          {...getRootProps()}
          className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-control border-2 border-dashed p-2 text-center text-sm font-semibold outline-none focus-visible:border-primary ${isDragActive ? 'border-primary bg-tint text-primary' : 'border-line text-muted hover:border-primary hover:text-primary'}`}
        >
          <input {...getInputProps()} />
          <ImagePlus className="size-6" aria-hidden />
          {t('UploadGallery.add')}
        </div>
      )}
    </div>
  );
};

export default UploadGallery;
