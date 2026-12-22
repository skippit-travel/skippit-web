import { placeLabel } from 'utils/helpers/location-helpers';
import { ReactNode, useState } from 'react';
import { isAxiosError } from 'actions/api';
import useI18n from 'i18n/use-i18n';
import useCountries from 'hooks/settings/use-countries';
import Status from 'utils/vars/commons/status';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { useNotification } from 'components/general/notification';
import FactList from 'components/general/fact-list';
import { ListingSkipperDef } from 'utils/shapes/product/skipper-def';
import PhotoStrip from 'components/cms/listings/photo-strip';
import QualificationItem from 'components/cms/listings/qualification-item';
import RejectListingModal from 'components/cms/listings/reject-listing-modal';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import 'react-image-lightbox/style.css';

type Props = {
  skipper: ListingSkipperDef;
  changeStatus: (id: number, status: string) => Promise<void>;
  reject: (id: number, reason: string) => Promise<void>;
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-5 py-8 first:pt-0">
    <h2 className="m-0 text-lg font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

const AdminSkipperListing = ({ skipper, changeStatus, reject }: Props) => {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const { countryName } = useCountries();
  const [isRejecting, setIsRejecting] = useState(false);
  const { company } = skipper;

  const saveApproval = async () => {
    try {
      await changeStatus(skipper.id, Status.ACTIVE);
    } catch (error) {
      const isConflict = isAxiosError(error) && error.response?.status === HttpResponseCode.CONFLICT;
      notifyError(`AdminSkipperListing.approve.${isConflict ? 'conflict' : 'failed'}`);
    }
  };

  const approve = () => showConfirmationModal({ message: t('AdminSkipperListing.confirm.message') })
    .then(saveApproval, () => {});

  return (
    <div className="flex flex-col">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className="self-start rounded-full sm:self-center bg-tint-strong px-2.5 py-0.5 text-xs font-semibold text-ink">{skipper.status}</span>
        {skipper.status === Status.PENDING && (
          <div className="flex gap-3 sm:ml-auto">
            <button type="button" onClick={() => setIsRejecting(true)} className={`${secondaryButtonClass} text-danger hover:bg-danger-tint`}>
              {t('AdminSkipperListing.reject')}
            </button>
            <button type="button" onClick={approve} className={primaryButtonClass}>
              {t('AdminSkipperListing.approve')}
            </button>
            {isRejecting && (
              <RejectListingModal onReject={reason => reject(skipper.id, reason)} onClose={() => setIsRejecting(false)} />
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col divide-y divide-line">
        {skipper.rejectionReason && (
          <Section title={t('AdminSkipperListing.rejectionReason')}>
            <p className="m-0 max-w-prose text-base break-words whitespace-pre-line text-ink">{skipper.rejectionReason}</p>
          </Section>
        )}
        <Section title={t('AdminSkipperListing.step1')}>
          <FactList
            facts={[
              { label: t('AdminSkipperListing.firstName'), value: skipper.firstName },
              { label: t('AdminSkipperListing.lastName'), value: skipper.lastName },
              { label: t('AdminSkipperListing.dob'), value: skipper.birthday },
              { label: t('AdminSkipperListing.mobile'), value: skipper.phone?.value },
              { label: t('AdminSkipperListing.languages'), value: skipper.languages?.map(lang => t(lang.code)).join(', ') },
            ]}
          />
        </Section>
        <Section title={t('AdminSkipperListing.step2')}>
          <FactList
            facts={[
              { label: t('AdminSkipperListing.departureAreas'), value: skipper.departureAreas?.map(placeLabel).join(' · ') },
              { label: t('AdminSkipperListing.cruisingAreas'), value: skipper.cruisingAreas?.map(placeLabel).join(' · ') },
            ]}
          />
          {skipper.bio && (
            <div>
              <h3 className="m-0 text-sm font-normal text-muted">{t('AdminSkipperListing.bio')}</h3>
              <p className="m-0 mt-1 max-w-prose text-base whitespace-pre-line text-ink">{skipper.bio}</p>
            </div>
          )}
        </Section>
        <Section title={t('AdminSkipperListing.step3')}>
          {!skipper.licenceTypes?.length && !skipper.qualifications?.length && (
            <p className="m-0 text-[15px] text-muted">{t('AdminSkipperListing.none')}</p>
          )}
          <FactList facts={[{ label: t('AdminSkipperListing.licenceTypes'), value: skipper.licenceTypes?.map(type => t(type)).join(', ') }]} />
          {!!skipper.qualifications?.length && (
            <div>
              <h3 className="m-0 text-sm font-normal text-muted">{t('AdminSkipperListing.qualifications')}</h3>
              <ul className="m-0 mt-1 flex list-none flex-col gap-1 p-0 font-medium text-ink">
                {skipper.qualifications.map(qualification => (
                  <QualificationItem key={qualification.id} image={qualification.photo} title={t(qualification.qualification?.title)} />
                ))}
              </ul>
            </div>
          )}
        </Section>
        <Section title={t('AdminSkipperListing.step4')}>
          <FactList
            facts={[
              { label: t('AdminSkipperListing.companyRegisteredName'), value: company?.registeredName },
              { label: t('AdminSkipperListing.companyBrandName'), value: company?.brandName },
              { label: t('AdminSkipperListing.companyCountry'), value: countryName(company?.country?.id) },
              { label: t('AdminSkipperListing.companyState'), value: company?.state },
              { label: t('AdminSkipperListing.companyCity'), value: company?.city },
              { label: t('AdminSkipperListing.companyZip'), value: company?.zip },
              { label: t('AdminSkipperListing.companyMainAddress'), value: company?.address },
              { label: t('AdminSkipperListing.companySecondaryAddress'), value: company?.address2 },
              { label: t('AdminSkipperListing.companyPhone'), value: company?.phone?.value },
              { label: t('AdminSkipperListing.companyEmail'), value: company?.email },
              { label: t('AdminSkipperListing.companyWebsite'), value: company?.website },
              { label: t('AdminSkipperListing.companyVatCode'), value: company?.vatCode },
              { label: t('AdminSkipperListing.companyVatNumber'), value: company?.vatNumber },
              { label: t('AdminSkipperListing.companyDirectorName'), value: company?.directorName },
            ]}
          />
        </Section>
        <Section title={t('AdminSkipperListing.media')}>
          <PhotoStrip title={t('AdminSkipperListing.profilePhoto')} photos={skipper.userPhoto ? [skipper.userPhoto] : []} />
          <PhotoStrip title={t('AdminSkipperListing.gallery')} photos={skipper.galleryPhotos ?? []} />
          <PhotoStrip title={t('AdminSkipperListing.id')} photos={skipper.idPhotos ?? []} />
        </Section>
      </div>
    </div>
  );
};

export default AdminSkipperListing;
