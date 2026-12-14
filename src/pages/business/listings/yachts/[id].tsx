import useSWR from 'swr';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import useApiAction from 'hooks/listings/use-api-action';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import ListingSection from 'components/business/listing/listing-section';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import YachtOverview from 'components/business/yachts/yacht-overview';
import YachtDetailsForm from 'components/business/yachts/yacht-details-form';
import YachtIdentityForm from 'components/business/yachts/yacht-identity-form';
import YachtPhotos from 'components/business/yachts/yacht-photos';
import YachtDepartures from 'components/business/yachts/yacht-departures';
import YachtCalendar from 'components/business/yachts/yacht-calendar';
import type * as Api from 'utils/shapes/api-types';

const BusinessYachtPage = () => {
  const { t, locale } = useI18n();
  const router = useRouter();
  const run = useApiAction();
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : undefined;
  const { data: yacht, mutate } = useSWR<Api.OwnerYachtResponse>(id ? [paths.ownerYacht(id), { locale }] : null);
  const { data: options } = useSWR<Api.OwnerYachtOptionsResponse>([paths.ownerYachtOptions, { locale }]);
  if (!id || !yacht || !options) return null;

  const editable = (group: Api.SourceGroup) => yacht.sources.find(source => source.group === group)?.editable ?? true;
  const locked = yacht.status === 'PENDING';
  const specs = editable('SPECS') && !locked;
  const presentation = editable('PRESENTATION') && !locked;
  const booking = editable('BOOKING') && !locked;

  const save = async (request: Promise<{ data: Api.OwnerYachtResponse }>) => {
    const result = await run(request, 'yachts.saved');
    if (result.ok) await mutate(result.data, { revalidate: false });
    return result.ok;
  };
  const query = { locale };

  const remove = async () => {
    const confirmed = await showConfirmationModal({ message: t('yachts.deleteConfirm') }).then(() => true, () => false);
    if (!confirmed) return;
    const result = await run(api.del(paths.ownerYacht(id)));
    if (result.ok) await router.push(ROUTES.BUSINESS_LISTINGS);
  };

  const uploadPhoto = (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return save(api.post(paths.ownerYachtPhotos(id), form, { params: query, headers: { 'Content-Type': 'multipart/form-data' } }));
  };

  const deletePhoto = (photo: Api.OwnerYachtPhoto) =>
    photo.remote || photo.id == null
      ? save(api.del(paths.ownerYachtRemotePhotos(id), { ...query, src: photo.image.original }))
      : save(api.del(paths.ownerYachtPhoto(id, photo.id), query));

  const propose = async (identity: Api.OwnerIdentityDto) => {
    const result = await run(api.post(paths.ownerYachtIdentity(id), identity), 'yachts.identity.proposed');
    if (result.ok) await mutate();
  };

  return (
    <LayoutDefault isBusinessView>
      <div className="mx-auto w-full max-w-4xl">
        <LayoutTitle title={yacht.name || t('yachts.unnamed')} />
        <ListingSection title={t('yachts.overview')}>
          <YachtOverview
            yacht={yacht}
            onStatus={status => save(api.put(paths.ownerYachtStatus(id), { status }, { params: query }))}
            onDelete={remove}
            onReviewChanged={() => mutate()}
          />
        </ListingSection>
        <ListingSection title={t('yachts.details')} description={locked ? t('yachts.lockedHelp') : undefined}>
          <YachtDetailsForm
            yacht={yacht}
            options={options}
            specsEditable={specs}
            presentationEditable={presentation}
            bookingEditable={booking}
            onSave={details => save(api.put(paths.ownerYacht(id), details, { params: query }))}
          />
        </ListingSection>
        {editable('SPECS') && !yacht.identityEditable && (
          <ListingSection title={t('yachts.identity.title')} description={t('yachts.identity.help')}>
            <YachtIdentityForm yacht={yacht} categories={options.categories} onPropose={propose} onReviewChanged={() => mutate()} />
          </ListingSection>
        )}
        <ListingSection title={t('yachts.photos.title')}>
          <YachtPhotos
            photos={yacht.photos}
            editable={presentation}
            onUpload={uploadPhoto}
            onOrder={photos => save(api.put(paths.ownerYachtPhotos(id), { photos }, { params: query }))}
            onDelete={deletePhoto}
          />
        </ListingSection>
        <ListingSection title={t('yachts.departures.title')} description={t('yachts.departures.help')}>
          <YachtDepartures schedules={yacht.schedules} editable={booking} onSave={schedules => save(api.put(paths.ownerYachtSchedules(id), schedules, { params: query }))} />
        </ListingSection>
        <ListingSection title={t('yachts.calendar')} description={t('yachts.calendarHelp')}>
          <YachtCalendar
            yacht={yacht}
            editable={booking}
            onRates={rates => save(api.put(paths.ownerYachtRates(id), rates, { params: query }))}
            onClearRates={(from, to) => save(api.del(paths.ownerYachtRates(id), { ...query, from, to }))}
            onLimits={limits => save(api.put(paths.ownerYachtLimits(id), limits, { params: query }))}
            onBlock={block => save(api.post(paths.ownerYachtBlocks(id), block, { params: query }))}
            onUnblock={blockId => save(api.del(paths.ownerYachtBlock(id, blockId), query))}
          />
        </ListingSection>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BusinessYachtPage, [Permission.BUSINESS]);
