import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useFormikContext } from 'formik';
import useI18n from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';
import SelectField from 'components/general/fields/select-field';
import type { OptionValue } from 'components/general/inputs/select-input';
import type CompanyDef from 'utils/shapes/general/company-def';
import type useCrewListing from 'hooks/listings/use-crew-listing';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { transformCrewListingCompanies } from 'utils/transform/transform-crew-listing';
import CompanyFormFields from 'components/settings/companies/company-form-fields';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import CrewListingCompanyPreview from 'components/business/profile/crew-listing-company-preview';
import CrewListingIdentityCardModal from 'components/business/profile/crew-listing-identity-card-modal';
import { secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  companies: ReturnType<typeof transformCrewListingCompanies>;
  countries: { value: number; label: string }[];
  onUploadLogo: (acceptedFiles: File[], rejectedFiles?: File[]) => Promise<void>;
  onDeleteLogo: () => Promise<void>;
  identityCard: ReturnType<typeof useCrewListing>['identityCard'];
};

const CrewListingCompanyDetails = ({ companies, countries, onUploadLogo, onDeleteLogo, identityCard }: Props) => {
  const { t } = useI18n();
  const [isNew, setIsNew] = useState(false);
  const { values, setFieldValue } = useFormikContext<CrewFormValues>();

  const listedCompany = values.company.id ? companies.find(company => company.id === values.company.id) : undefined;
  let selectedCompany: Partial<CompanyDef> = {};
  if (values.company.id) selectedCompany = listedCompany ?? {};
  else if (values.company.status) selectedCompany = values.company;

  const selectActive = companies.length > 1 || (companies.length === 1 && companies[0].status === Status.ACTIVE);
  const formActive = !companies.length || selectedCompany.status === Status.DRAFT || isNew;
  const previewCompany = listedCompany?.status === Status.ACTIVE ? listedCompany : undefined;

  const onCompanySelect = (value: OptionValue) => {
    const selected = companies.find(company => company.id === value);
    if (!selected) return;
    setIsNew(false);
    setFieldValue('company', selected.status === Status.ACTIVE ? { id: value } : { ...CompanyInitialValues, ...selected });
  };

  if (!values.id) return null;
  return (
    <div className="flex flex-col gap-6 font-sans">
      {selectActive && (
        <SelectField
          name="company.id"
          label={t('listing.crew.company')}
          placeholder={t('listing.crew.company.select')}
          options={companies}
          onChange={onCompanySelect}
          required
        />
      )}
      {selectActive && !formActive && (
        <div className="flex items-center gap-4 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
          {t('listing.crew.company.or')}
        </div>
      )}
      {!formActive && (
        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setFieldValue('company', CompanyInitialValues);
          }}
          className={`${secondaryButtonClass} w-full`}
        >
          <Plus className="size-4" aria-hidden />
          {t('listing.crew.company.new.button')}
        </button>
      )}
      {selectActive && isNew && (
        <h2 className="m-0 font-display text-xl font-semibold tracking-tight text-ink">{t('listing.crew.company.new.title')}</h2>
      )}
      {formActive && <CompanyFormFields countries={countries} onUploadLogo={onUploadLogo} onDeleteLogo={onDeleteLogo} />}
      {previewCompany && <CrewListingCompanyPreview company={transformCompanyDetails(previewCompany)} />}
      <CrewListingIdentityCardModal
        isOpen={identityCard.isIdentityCardModalOpen}
        errors={identityCard.identityCardErrors}
        updateErrors={identityCard.updateIdentityCardErrors}
        handleClose={identityCard.closeIdentityCardModal}
        onSubmit={identityCard.onUploadIdentityCard}
      />
    </div>
  );
};

export default CrewListingCompanyDetails;
