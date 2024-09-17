import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useFormikContext } from 'formik';
import { useState, useCallback } from 'react';
import Status from 'utils/vars/commons/Status';
import Button from 'components/general/button';
import { SelectField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import CompanyFormFields from 'components/settings/companies/CompanyFormFields';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import { CompanyEmpty, CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import CrewListingCompanyPreview from 'components/business/profile/CrewListingCompanyPreview';
import CrewListingIdentityCardModal from 'components/business/profile/CrewListingIdentityCardModal';
import styled from 'styled-components';

const DividerSC = styled.span`
  display: flex;
  align-items: center;
  margin-top: ${({ theme }) => theme.space.medium};
  margin-bottom: ${({ theme }) => theme.space.medium};
  &:before {
    content: ' ';
    width: 100%;
    margin-right: 10px;
    border-bottom: 1px solid ${props => props.theme.border.color.primary};
  }
  &:after {
    content: ' ';
    width: 100%;
    margin-left: 10px;
    border-bottom: 1px solid ${props => props.theme.border.color.primary};
  }
`;
const CrewListingCompanyPreviewSC = styled(CrewListingCompanyPreview)`
  margin-top: ${props => props.theme.space.medium};
`;
const TitleSC = styled(Typography)`
  text-align: center;
  margin-top: ${({ theme }) => theme.space.medium};
`;

const CrewListingCompanyDetails = ({ companies, countries, onUploadLogo, onDeleteLogo, identityCard }) => {
  const { t } = useI18n();
  const [isNew, setIsNew] = useState(false);
  const { values, setFieldValue } = useFormikContext();

  let selectedCompany = CompanyEmpty;
  if (values.company.id) selectedCompany = companies.filter(company => company.id === values.company.id)?.[0] ?? CompanyEmpty;
  else if (values.company.status) selectedCompany = values.company;

  const selectActive = companies.length > 1 || (companies.length === 1 && companies[0].status === Status.ACTIVE);
  const formActive = !companies.length || selectedCompany.status === Status.DRAFT || isNew;
  const dividerActive = selectActive && !formActive;
  const previewActive = selectedCompany.id && selectedCompany.status === Status.ACTIVE;

  const onCompanySelect = useCallback(
    e => {
      const selected = companies.filter(comp => comp.id === e.target.value)?.[0];
      setIsNew(false);
      setFieldValue('company', selected.status === Status.ACTIVE ? { id: e.target.value } : { ...CompanyInitialValues, ...selected });
    },
    [companies, setFieldValue]
  );

  if (!values.id || values.id === '') return null;
  return (
    <div>
      {selectActive && (
        <SelectField name="company.id" label={t('listing.crew.company')} variant="outlined" options={companies} onChange={onCompanySelect} required />
      )}
      {dividerActive && <DividerSC>{t('listing.crew.company.or')}</DividerSC>}
      {!formActive && (
        <Button
          type="button"
          variant="outlined"
          style={{ width: '100%' }}
          onClick={() => {
            setIsNew(true);
            setFieldValue('company', CompanyInitialValues);
          }}
        >
          {t('listing.crew.company.new.button')}
        </Button>
      )}
      {selectActive && isNew && <TitleSC variant="h4">{t('listing.crew.company.new.title')}</TitleSC>}
      {formActive && <CompanyFormFields countries={countries} onUploadLogo={onUploadLogo} onDeleteLogo={onDeleteLogo} />}
      {previewActive && <CrewListingCompanyPreviewSC company={transformCompanyDetails(selectedCompany)} />}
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

CrewListingCompanyDetails.propTypes = {
  companies: PropTypes.array.isRequired,
  countries: PropTypes.array.isRequired,
  onUploadLogo: PropTypes.func.isRequired,
  onDeleteLogo: PropTypes.func.isRequired,
  identityCard: PropTypes.shape({
    isIdentityCardModalOpen: PropTypes.bool.isRequired,
    identityCardErrors: PropTypes.object,
    updateIdentityCardErrors: PropTypes.func.isRequired,
    closeIdentityCardModal: PropTypes.func.isRequired,
    onUploadIdentityCard: PropTypes.func.isRequired,
  }),
};

export default CrewListingCompanyDetails;
