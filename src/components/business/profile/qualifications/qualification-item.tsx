import Image from 'next/image';
import { X } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

type Props = {
  title: string;
  photo: string;
  onRemove: () => void;
};

const QualificationItem = ({ title, photo, onRemove }: Props) => {
  const { t } = useI18n();
  return (
    <li className="flex items-center gap-4 py-3 pr-2 pl-3 font-sans">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-control bg-tint">
        {photo && <Image src={photo} alt="" fill sizes="48px" className="object-cover" />}
      </span>
      <span className="min-w-0 flex-1 truncate font-semibold text-ink">{title}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={t('listing.crew.licence.remove', { name: title })}
        className="flex size-10 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-muted hover:bg-danger-tint hover:text-danger"
      >
        <X className="size-4" aria-hidden />
      </button>
    </li>
  );
};

export default QualificationItem;
