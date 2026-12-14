import { useState } from 'react';
import useSWR from 'swr';
import { Form, Formik } from 'formik';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useApiAction from 'hooks/listings/use-api-action';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import ListingSection from 'components/business/listing/listing-section';
import Alert from 'components/general/alert';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import ImportPreview from 'components/business/yachts/import-preview';
import OwnerReviewPanel from 'components/business/yachts/owner-review-panel';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import type * as Api from 'utils/shapes/api-types';

const NO_GRANTS: Api.OwnerGrantResponse[] = [];
const NO_REVIEWS: Api.OwnerReviewResponse[] = [];
const NO_YACHTS: Api.OwnerYachtTeaserResponse[] = [];
const RIGHTS = ['canImport', 'canSync', 'canBook', 'presentation', 'calendar'] as const;

const YachtConnectionsPage = () => {
  const { t } = useI18n();
  const run = useApiAction();
  const [previewing, setPreviewing] = useState<number>();
  const { data: grants = NO_GRANTS, mutate: mutateGrants } = useSWR<Api.OwnerGrantResponse[]>(paths.ownerConnections);
  const { data: providers } = useSWR<Api.OwnerProviderResponse[]>(paths.ownerConnectionProviders);
  const { data: reviews = NO_REVIEWS, mutate: mutateReviews } = useSWR<Api.OwnerReviewResponse[]>(paths.ownerReviews);
  const { data: yachts = NO_YACHTS, mutate: mutateYachts } = useSWR<Api.OwnerYachtTeaserResponse[]>(paths.ownerYachts);
  const claims = reviews.filter(review => review.kind === 'CLAIM' && review.state !== 'WITHDRAWN');

  const act = async (request: Promise<{ data: unknown }>, success?: string) => {
    const result = await run(request, success);
    if (result.ok) await Promise.all([mutateGrants(), mutateReviews(), mutateYachts()]);
    return result.ok;
  };

  const disconnect = async (grantId: number) => {
    const confirmed = await showConfirmationModal({ message: t('yachts.grant.disconnectConfirm') }).then(() => true, () => false);
    if (confirmed) await act(api.post(paths.ownerConnectionDisconnect(grantId)));
  };

  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-4xl">
        <LayoutTitle title={t('yachts.connections.title')} />
        <ListingSection title={t('yachts.connections.request')} description={t('yachts.connections.requestHelp')}>
          {providers && <Formik
            initialValues={{ provider: providers[0]?.provider ?? '', account: '', note: '' }}
            onSubmit={async (values, { resetForm }) => {
              const ok = await act(api.post(paths.ownerConnections, { provider: values.provider, account: values.account.trim(), note: values.note.trim() || undefined }), 'yachts.connections.requested');
              if (ok) resetForm();
            }}
          >
            {({ isSubmitting, values }) => (
              <Form className="grid gap-4 sm:grid-cols-2" aria-label={t('yachts.connections.request')}>
                <SelectField name="provider" label={t('yachts.connections.provider')} options={providers.map(item => ({ value: item.provider, label: item.provider }))} required />
                <TextField name="account" label={t('yachts.connections.account')} required maxLength={200} />
                <TextField name="note" label={t('yachts.connections.note')} multiline minRows={3} maxLength={1000} className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <button type="submit" disabled={isSubmitting || !values.provider || !values.account.trim()} className={primaryButtonClass}>{t('yachts.connections.send')}</button>
                </div>
              </Form>
            )}
          </Formik>}
        </ListingSection>
        <ListingSection title={t('yachts.connections.list')}>
          {grants.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.connections.empty')}</p>}
          {grants.map(grant => (
            <article key={grant.id} className="flex flex-col gap-3 rounded-panel border border-line p-5" data-grant={grant.id} data-state={grant.state}>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="m-0 text-base font-semibold text-ink">{`${grant.provider} · ${grant.account}`}</h3>
                <span className="rounded-full bg-tint-strong px-2.5 py-0.5 text-sm font-semibold text-ink">{t(`yachts.grant.${grant.state}`)}</span>
                {grant.usable && <span className="rounded-full bg-tint px-2.5 py-0.5 text-sm text-ink">{t('yachts.grant.usable')}</span>}
              </div>
              {grant.state === 'GRANTED' && (
                <p className="m-0 text-[15px] text-body">
                  {t('yachts.grant.scope', { smart_count: grant.vessels, rights: RIGHTS.filter(right => grant[right]).map(right => t(`yachts.grant.right.${right}`)).join(', ') })}
                </p>
              )}
              {grant.reason && <Alert tone="error">{grant.reason}</Alert>}
              <div className="flex flex-wrap gap-3">
                {grant.state === 'GRANTED' && !grant.consentedAt && (
                  <button type="button" onClick={() => act(api.post(paths.ownerConnectionConsent(grant.id)), 'yachts.grant.consented')} className={primaryButtonClass}>{t('yachts.grant.consent')}</button>
                )}
                {grant.usable && (
                  <button type="button" onClick={() => setPreviewing(previewing === grant.id ? undefined : grant.id)} className={secondaryButtonClass}>{t('yachts.grant.preview')}</button>
                )}
                {(grant.state === 'REQUESTED' || grant.state === 'GRANTED') && (
                  <button type="button" onClick={() => disconnect(grant.id)} className={secondaryButtonClass}>{t('yachts.grant.disconnect')}</button>
                )}
              </div>
              {previewing === grant.id && grant.usable && (
                <ImportPreview grantId={grant.id} ownYachts={yachts} onImported={() => Promise.all([mutateReviews(), mutateYachts()])} />
              )}
            </article>
          ))}
        </ListingSection>
        <ListingSection title={t('yachts.claims.title')} description={t('yachts.claims.help')}>
          {claims.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.claims.empty')}</p>}
          {claims.map(claim => (
            <div key={claim.id} className="flex flex-col gap-2" data-claim={claim.listingName}>
              <span className="text-[15px] font-semibold text-ink">{t('yachts.claims.of', { name: claim.listingName ?? claim.listing, key: claim.externalKey ?? '' })}</span>
              <OwnerReviewPanel reviewId={claim.id} onChanged={() => mutateReviews()} />
            </div>
          ))}
        </ListingSection>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(YachtConnectionsPage, [Permission.BUSINESS]);
