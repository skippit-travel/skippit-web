import { useState } from 'react';
import { Download } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import downloadFile from 'utils/helpers/download-file';
import useApiAction from 'hooks/listings/use-api-action';
import Alert from 'components/general/alert';
import FactList from 'components/general/fact-list';
import PhotoStrip from 'components/cms/listings/photo-strip';
import ReasonModal from 'components/cms/yachts/reason-modal';
import { iconButtonClass, primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  detail: Api.AdminReviewResponse;
  onApprove: () => Promise<unknown>;
  onReject: (reason: string) => Promise<boolean>;
};

const Heading = ({ children }: { children: string }) => <h2 className="m-0 font-display text-lg font-semibold text-ink">{children}</h2>;

const AdminYachtReview = ({ detail, onApprove, onReject }: Props) => {
  const { t, formatDate } = useI18n();
  const run = useApiAction();
  const [rejecting, setRejecting] = useState(false);
  const { review, listing, claim } = detail;
  const when = (value?: string) => (value ? formatDate(new Date(value), 'd MMM yyyy HH:mm') : undefined);
  const pending = review.state === 'PENDING';

  return (
    <div className="flex max-w-4xl flex-col gap-8 font-sans">
      <FactList
        facts={[
          { label: t('yachts.admin.kind'), value: t(`yachts.reviewKind.${review.kind}`) },
          { label: t('admin.field.status'), value: t(`yachts.review.${review.state}`) },
          { label: t('yachts.admin.owner'), value: `${detail.ownerName}${detail.ownerEmail ? ` · ${detail.ownerEmail}` : ''}` },
          { label: t('yachts.admin.listing'), value: `${listing.name ?? listing.id} · ${t(`yachts.status.${detail.listingStatus}`)}` },
          { label: t('yachts.admin.manager'), value: `${t(`yachts.manager.${detail.manager}`)}${detail.managerName ? ` · ${detail.managerName}` : ''}` },
          { label: t('yachts.admin.submittedAt'), value: when(review.submittedAt) },
          { label: t('yachts.admin.decidedAt'), value: when(review.decidedAt) },
        ]}
      />
      {detail.stale && <Alert tone="error">{t('yachts.admin.stale')}</Alert>}
      {review.note && <p className="m-0 rounded-control bg-tint px-4 py-3 text-[15px] text-body">{review.note}</p>}
      {review.reason && <Alert tone="error">{review.reason}</Alert>}

      {claim && (
        <section className="flex flex-col gap-3">
          <Heading>{t('yachts.admin.claim')}</Heading>
          <FactList
            facts={[
              { label: t('yachts.admin.provider'), value: `${claim.provider} · ${claim.connection}` },
              { label: t('yachts.admin.boat'), value: `${claim.suppliedName ?? claim.key}${claim.suppliedModel ? ` · ${claim.suppliedModel}` : ''}` },
              { label: t('yachts.admin.reference'), value: `${claim.scope} / ${claim.key}` },
              { label: t('yachts.admin.knownToListing'), value: t(claim.knownToListing ? 'yachts.yes' : 'yachts.no') },
              { label: t('yachts.import.mode'), value: review.proposal?.mode ? t(`yachts.import.mode.${review.proposal.mode}`) : undefined },
            ]}
          />
        </section>
      )}
      {review.kind === 'IDENTITY' && review.proposal && (
        <section className="flex flex-col gap-3">
          <Heading>{t('yachts.admin.proposal')}</Heading>
          <p className="m-0 text-[15px]">{t('yachts.admin.rename', { from: listing.name ?? '', to: review.proposal.name ?? '', model: review.proposal.model ?? '' })}</p>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <Heading>{t('yachts.review.proofs')}</Heading>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {review.proofs.map(proof => (
            <li key={proof.id} className="flex items-center gap-2 text-[15px]">
              <span className="flex-1">{proof.name}</span>
              <button type="button" aria-label={t('yachts.review.download', { name: proof.name })} onClick={() => run(downloadFile(paths.adminYachtReviewProof(review.id, proof.id), proof.name))} className={`${iconButtonClass} text-ink hover:bg-tint`}>
                <Download className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <Heading>{t('yachts.admin.listingDetails')}</Heading>
        {listing.missing.length > 0 && <Alert tone="error">{t('yachts.missing', { items: listing.missing.map(item => t(`yachts.missing.${item}`)).join(', ') })}</Alert>}
        <FactList
          facts={[
            { label: t('yachts.field.model'), value: [listing.builder, listing.model].filter(Boolean).join(' ') },
            { label: t('yachts.field.cabins'), value: listing.cabins },
            { label: t('yachts.field.maxPersons'), value: listing.maxPersons },
            { label: t('yachts.departures.title'), value: listing.schedules.map(schedule => schedule.departure.name).join(', ') },
            { label: t('yachts.rates.title'), value: listing.rates.length },
          ]}
        />
        {listing.descriptionEn && <p className="m-0 text-[15px] whitespace-pre-line">{listing.descriptionEn}</p>}
        <PhotoStrip title={t('yachts.photos.title')} photos={listing.photos.map(photo => photo.image)} />
      </section>

      {(detail.matches.length > 0 || detail.conflicts.length > 0) && (
        <section className="flex flex-col gap-3">
          <Heading>{t('yachts.admin.matches')}</Heading>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {detail.matches.map(match => (
              <li key={match.listing} className="rounded-control bg-tint px-4 py-2 text-[15px]" data-match={match.listing}>
                {`${match.name}${match.model ? ` · ${match.model}` : ''} · #${match.listing} · ${t(`yachts.manager.${match.manager}`)}${match.managerName ? ` (${match.managerName})` : ''} · ${match.reason}`}
              </li>
            ))}
            {detail.conflicts.map(conflict => <li key={conflict} className="text-[15px] text-danger">{conflict}</li>)}
          </ul>
        </section>
      )}

      {review.events.length > 0 && (
        <ol className="m-0 flex list-none flex-col gap-1 p-0 text-sm text-muted">
          {review.events.map(event => (
            <li key={`${event.action}-${event.at}`}>
              {t(`yachts.event.${event.action}`, { actor: event.actor, date: when(event.at) ?? '' })}
              {event.reason ? ` · ${event.reason}` : ''}
            </li>
          ))}
        </ol>
      )}

      {pending && (
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onApprove} disabled={detail.stale} className={primaryButtonClass}>{t('yachts.admin.approve')}</button>
          <button type="button" onClick={() => setRejecting(true)} className={secondaryButtonClass}>{t('yachts.admin.reject')}</button>
        </div>
      )}
      {rejecting && (
        <ReasonModal title={t('yachts.admin.rejectTitle')} description={t('yachts.admin.rejectHelp')} action={t('yachts.admin.reject')} onConfirm={onReject} onClose={() => setRejecting(false)} />
      )}
    </div>
  );
};

export default AdminYachtReview;
