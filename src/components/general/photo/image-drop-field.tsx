import Image from 'next/image';
import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Upload } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import useI18n from 'i18n/use-i18n';

type Props = {
  title: string;
  hint: string;
  icon: LucideIcon;
  error?: string;
  onDrop: (file: File) => void;
};

const ImageDropField = ({ title, hint, icon: Icon, error, onDrop }: Props) => {
  const { t } = useI18n();
  const [previewUrl, setPreviewUrl] = useState<string>();
  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    multiple: false,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
    onDrop: acceptedFiles => {
      if (!acceptedFiles[0]) return;
      onDrop(acceptedFiles[0]);
      setPreviewUrl(URL.createObjectURL(acceptedFiles[0]));
    },
  });
  return (
    <div className="flex flex-col gap-1.5">
      <div
        {...getRootProps()}
        className={`flex items-center gap-4 rounded-panel border border-dashed p-4 font-sans outline-none ${isDragActive ? 'border-primary bg-tint' : error ? 'border-danger' : 'border-line'}`}
      >
        <input {...getInputProps()} />
        <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-control bg-tint text-primary">
          {previewUrl ? <Image src={previewUrl} alt="" fill sizes="56px" className="object-cover" /> : <Icon className="size-6" aria-hidden />}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-semibold text-ink">{title}</span>
          <span className="text-sm text-muted">{hint}</span>
        </span>
        <button
          type="button"
          onClick={open}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-control border border-line bg-white px-3.5 font-sans text-sm font-semibold text-ink hover:bg-tint"
        >
          <Upload className="size-4" aria-hidden />
          {previewUrl ? t('ImageDropField.replace') : t('ImageDropField.upload')}
        </button>
      </div>
      {error && <p role="alert" className="m-0 text-sm text-danger">{error}</p>}
    </div>
  );
};

export default ImageDropField;
