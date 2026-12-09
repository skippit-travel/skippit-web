import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Eye, Pencil, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';
import StatusSwitch from 'components/general/status-switch';

type Props = {
  status: Status;
  name: string;
  userPhoto: string;
  edit: string;
  availability: string;
  preview: string;
  onChangeStatus: (status: Status) => void;
  onDelete: () => void;
};

const actionClass =
  'inline-flex h-10 cursor-pointer items-center gap-2 rounded-control border-0 bg-transparent px-3 font-sans text-[15px] font-semibold no-underline';

const CrewListingTeaser = ({ status, name, userPhoto, edit, availability, preview, onChangeStatus, onDelete }: Props) => {
  const { t } = useI18n();
  return (
    <article className="flex flex-col gap-4 rounded-panel border border-line p-5 font-sans">
      <div className="flex items-center gap-4">
        <Image width={64} height={64} src={userPhoto} alt={t('CrewListingTeaser.user-photo-alt')} className="size-16 shrink-0 rounded-full object-cover ring-1 ring-line" />
        <div className="flex min-w-0 flex-col items-start gap-2">
          <h2 className="m-0 truncate font-display text-xl font-semibold tracking-tight text-ink">{name}</h2>
          <StatusSwitch status={status} onChange={onChangeStatus} />
        </div>
      </div>
      <div className="-mx-3 -mb-2 flex flex-wrap gap-1 border-t border-line pt-3">
        <Link href={edit} className={`${actionClass} text-ink hover:bg-tint`}>
          <Pencil className="size-4" aria-hidden />
          {t('CrewListingTeaser.edit')}
        </Link>
        <Link href={availability} className={`${actionClass} text-ink hover:bg-tint`}>
          <CalendarDays className="size-4" aria-hidden />
          {t('CrewListingTeaser.availability')}
        </Link>
        <Link href={preview} target="_blank" className={`${actionClass} text-ink hover:bg-tint`}>
          <Eye className="size-4" aria-hidden />
          {t('CrewListingTeaser.preview')}
        </Link>
        <button type="button" onClick={onDelete} className={`${actionClass} text-danger hover:bg-danger-tint sm:ml-auto`}>
          <Trash2 className="size-4" aria-hidden />
          {t('CrewListingTeaser.delete')}
        </button>
      </div>
    </article>
  );
};

export default CrewListingTeaser;
