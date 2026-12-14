import { useState } from 'react';
import useSWR from 'swr';
import { Download, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useApiAction from 'hooks/listings/use-api-action';
import downloadFile from 'utils/helpers/download-file';
import Alert from 'components/general/alert';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import FileButton from 'components/business/yachts/file-button';
import { iconButtonClass, primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = { reviewId: number; onChanged?: () => unknown };

const OPEN_STATES: Api.ReviewState[] = ['DRAFT', 'REJECTED'];

const OwnerReviewPanel = ({ reviewId, onChanged }: Props) => {
  const { t, formatDate } = useI18n();
  const run = useApiAction();
  const [note, setNote] = useState('');
  const { data: review, mutate } = useSWR<Api.OwnerReviewResponse>(paths.ownerReview(reviewId));
  if (!review) return null;
  const editable = OPEN_STATES.includes(review.state);

  const refresh = async (result: { ok: boolean }) => {
    if (!result.ok) return;
    await mutate();
    await onChanged?.();
  };

  const upload = async (file: File) => {
    const form = new FormData();
    form.append('file', file);
    await refresh(await run(api.post(paths.ownerReviewProofs(reviewId), form, { headers: { 'Content-Type': 'multipart/form-data' } })));
  };

  return (
    <div className="flex flex-col gap-4 rounded-panel border border-line p-5" data-review={review.kind}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="m-0 text-base font-semibold text-ink">{t(`yachts.reviewKind.${review.kind}`)}</h3>
        <span className="rounded-full bg-tint-strong px-2.5 py-0.5 text-sm font-semibold text-ink" data-state={review.state}>{t(`yachts.review.${review.state}`)}</span>
      </div>
      {review.proposal?.name && review.kind !== 'LISTING' && (
        <p className="m-0 text-[15px] text-body">{t('yachts.review.proposal', { name: review.proposal.name, model: review.proposal.model ?? '' })}</p>
      )}
      {review.state === 'REJECTED' && review.reason && <Alert tone="error">{t('yachts.review.reason', { reason: review.reason })}</Alert>}
      {review.state === 'PENDING' && <p className="m-0 text-[15px] text-muted">{t('yachts.review.waiting')}</p>}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-ink">{t('yachts.review.proofs')}</span>
        {review.proofs.length === 0 && <span className="text-sm text-muted">{t('yachts.review.noProofs')}</span>}
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {review.proofs.map(proof => (
            <li key={proof.id} className="flex items-center gap-2 text-[15px]">
              <span className="min-w-0 flex-1 truncate">{proof.name}</span>
              <button type="button" aria-label={t('yachts.review.download', { name: proof.name })} onClick={() => run(downloadFile(paths.ownerReviewProof(reviewId, proof.id), proof.name))} className={`${iconButtonClass} text-ink hover:bg-tint`}>
                <Download className="size-4" aria-hidden />
              </button>
              {editable && (
                <button type="button" aria-label={t('yachts.review.removeProof', { name: proof.name })} onClick={async () => refresh(await run(api.del(paths.ownerReviewProof(reviewId, proof.id))))} className={`${iconButtonClass} text-danger hover:bg-danger-tint`}>
                  <Trash2 className="size-4" aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ul>
        {editable && <div><FileButton name="proof" label={t('yachts.review.addProof')} accept="application/pdf,image/jpeg,image/png" onFile={upload} /></div>}
      </div>
      {editable && (
        <FieldFrame label={t('yachts.review.note')}>
          <textarea name="note" value={note} onChange={event => setNote(event.target.value)} rows={3} maxLength={1000} className={`${controlClass()} py-3`} />
        </FieldFrame>
      )}
      <div className="flex flex-wrap gap-3">
        {editable && (
          <button type="button" onClick={async () => {
            const result = await run(api.post(paths.ownerReviewSubmit(reviewId), { note: note.trim() || undefined }), 'yachts.review.submitted');
            if (result.ok) setNote('');
            await refresh(result);
          }} className={primaryButtonClass}>
            {t('yachts.review.submit')}
          </button>
        )}
        {review.state === 'PENDING' && (
          <button type="button" onClick={async () => refresh(await run(api.post(paths.ownerReviewWithdraw(reviewId))))} className={secondaryButtonClass}>
            {t('yachts.review.withdraw')}
          </button>
        )}
      </div>
      {review.events.length > 0 && (
        <ol className="m-0 flex list-none flex-col gap-1 border-t border-line p-0 pt-3 text-sm text-muted">
          {review.events.map(event => (
            <li key={`${event.action}-${event.at}`}>
              {t(`yachts.event.${event.action}`, { actor: event.actor, date: formatDate(new Date(event.at), 'd MMM yyyy HH:mm') })}
              {event.reason ? ` · ${event.reason}` : ''}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default OwnerReviewPanel;
