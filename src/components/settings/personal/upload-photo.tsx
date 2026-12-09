import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import { MouseEvent } from 'react';
import { useDropzone } from 'react-dropzone';

const imagePlaceholder = '/img/image-placeholder.jpg';

type Props = {
  value?: string;
  placeholder?: string;
  onUpload: (acceptedFiles: File[]) => void;
  onDelete: (e: MouseEvent<HTMLButtonElement>) => void;
};

const UploadPhoto = ({ value, placeholder = imagePlaceholder, onUpload, onDelete }: Props) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps, open, isDragActive } = useDropzone({
    onDrop: onUpload,
    noDrag: false,
    noClick: true,
    multiple: false,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`flex flex-wrap items-center gap-5 rounded-panel border border-dashed p-4 font-sans outline-none ${isDragActive ? 'border-primary bg-tint' : 'border-transparent'}`}
    >
      <input {...getInputProps()} />
      <Image
        width={104}
        height={104}
        src={value ?? placeholder}
        alt={t('business.listing.profile.photo.alt')}
        className="size-26 rounded-full object-cover ring-1 ring-line"
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={open}
          className="h-11 cursor-pointer rounded-control border-0 bg-primary px-5 font-sans text-[15px] font-semibold text-white hover:bg-primary-hover"
        >
          {t('business.listing.profile.photo.upload')}
        </button>
        {value && (
          <button
            type="button"
            onClick={onDelete}
            className="h-11 cursor-pointer rounded-control border border-line bg-white px-5 font-sans text-[15px] font-semibold text-ink hover:bg-tint"
          >
            {t('business.listing.profile.photo.delete')}
          </button>
        )}
      </div>
    </div>
  );
};

export default UploadPhoto;
