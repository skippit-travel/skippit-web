import Link from 'next/link';
import { Eye, Trash2 } from 'lucide-react';
import ROUTES from 'utils/vars/routes';
import useI18n from 'i18n/use-i18n';
import Alert from 'components/general/alert';
import Switch from 'components/general/switch';
import OwnerReviewPanel from 'components/business/yachts/owner-review-panel';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  yacht: Api.OwnerYachtResponse;
  onStatus: (status: Api.Status) => void;
  onDelete: () => void;
  onReviewChanged: () => unknown;
};

const YachtOverview = ({ yacht, onStatus, onDelete, onReviewChanged }: Props) => {
  const { t } = useI18n();
  const shown = yacht.status === 'ACTIVE' || yacht.status === 'HIDDEN';
  const deletable = yacht.status === 'DRAFT' || yacht.status === 'REJECTED';
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-tint-strong px-3 py-1 text-sm font-semibold text-ink" data-status={yacht.status}>{t(`yachts.status.${yacht.status}`)}</span>
        {shown && <Switch checked={yacht.status === 'ACTIVE'} label={t('yachts.visible')} onChange={checked => onStatus(checked ? 'ACTIVE' : 'HIDDEN')} />}
        <Link href={ROUTES.BUSINESS_LISTINGS_YACHT_PREVIEW(yacht.id)} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-control px-3 text-[15px] font-semibold text-ink no-underline hover:bg-tint">
          <Eye className="size-4" aria-hidden />
          {t('yachts.preview')}
        </Link>
        {deletable && (
          <button type="button" onClick={onDelete} className="ml-auto inline-flex h-10 cursor-pointer items-center gap-2 rounded-control border-0 bg-transparent px-3 font-sans text-[15px] font-semibold text-danger hover:bg-danger-tint">
            <Trash2 className="size-4" aria-hidden />
            {t('yachts.delete')}
          </button>
        )}
      </div>
      {yacht.paused && <Alert tone="error">{t(`yachts.pausedHelp.${yacht.paused}`)}</Alert>}
      {yacht.status === 'DISABLED' && <Alert tone="error">{t('yachts.suspended')}</Alert>}
      {yacht.missing.length > 0 && (
        <p className="m-0 text-[15px] text-muted" data-missing>
          {t('yachts.missing', { items: yacht.missing.map(item => t(`yachts.missing.${item}`)).join(', ') })}
        </p>
      )}
      <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-3">
        {yacht.sources.map(source => (
          <li key={source.group} className="rounded-control bg-tint px-3 py-2 text-sm" data-source={source.group}>
            <span className="block font-semibold text-ink">{t(`yachts.source.${source.group}`)}</span>
            <span className="text-muted">
              {source.editable
                ? t('yachts.source.local')
                : t('yachts.source.synced', { provider: source.provider ?? '', connection: source.connection ?? '' })}
            </span>
          </li>
        ))}
      </ul>
      {yacht.review && <OwnerReviewPanel reviewId={yacht.review.id} onChanged={onReviewChanged} />}
    </div>
  );
};

export default YachtOverview;
