import Image from 'next/image';
import Link from 'next/link';
import { Pencil, Ship } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import type * as Api from 'utils/shapes/api-types';

type Props = { yacht: Api.OwnerYachtTeaserResponse };

const YachtListingTeaser = ({ yacht }: Props) => {
  const { t } = useI18n();
  return (
    <article className="flex items-center gap-4 rounded-panel border border-line p-5 font-sans">
      {yacht.photo ? (
        <Image width={64} height={64} src={yacht.photo.small} alt="" className="size-16 shrink-0 rounded-control object-cover ring-1 ring-line" />
      ) : (
        <span className="flex size-16 shrink-0 items-center justify-center rounded-control bg-tint text-muted"><Ship className="size-6" aria-hidden /></span>
      )}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
        <h2 className="m-0 truncate font-display text-xl font-semibold tracking-tight text-ink">{yacht.name || t('yachts.unnamed')}</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-tint-strong px-2.5 py-0.5 font-semibold text-ink">{t(`yachts.status.${yacht.status}`)}</span>
          {yacht.review && <span className="rounded-full bg-tint px-2.5 py-0.5 text-ink">{t(`yachts.review.${yacht.review}`)}</span>}
          {yacht.paused && <span className="rounded-full bg-danger-tint px-2.5 py-0.5 font-semibold text-danger">{t(`yachts.paused.${yacht.paused}`)}</span>}
        </div>
      </div>
      <Link href={ROUTES.BUSINESS_LISTINGS_YACHT(yacht.id)} className="inline-flex h-10 items-center gap-2 rounded-control px-3 text-[15px] font-semibold text-ink no-underline hover:bg-tint">
        <Pencil className="size-4" aria-hidden />
        {t('yachts.edit')}
      </Link>
    </article>
  );
};

export default YachtListingTeaser;
