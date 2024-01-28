import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import CompanyShape from 'utils/shapes/general/CompanyShape';
import Typography from 'components/general/typography/Typography';
import CrewListingCompanyPreviewItem from 'components/business/profile/CrewListingCompanyPreviewItem';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.xxsmall};
  border: 1px solid rgba(0, 0, 0, 0.23);
  border-radius: 4px;
`;
const Title = styled(Typography)`
  &&{
    text-align: center;
    margin-bottom: ${props => props.theme.space.xsmall};
  }
`;
const SectionSC = styled.section`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.space.medium};
  padding: 0 ${props => props.theme.space.xxsmall};
  &:not(:last-child) {
    margin-bottom: ${props => props.theme.space.xxsmall};
    padding-bottom: ${props => props.theme.space.xxsmall};
    border-bottom: 1px solid ${props => props.theme.border.color.primary};
  }
`;

const CrewListingCompanyPreview = ({ company, className }) => {
  const { t } = useI18n();
  console.log(company)
  return (
    <ContainerSC className={className}>
      <Title variant="h3">{t('CrewListingCompanyPreview.title', { company: company.registeredName })}</Title>
      <SectionSC>
        { company.registeredName && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.registeredName')} value={company.registeredName} /> }
        { company.brandName && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.brandName')} value={company.brandName} /> }
      </SectionSC>
      <SectionSC>
        { company.country && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.country')} value={company.country.name} /> }
        { company.city && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.city')} value={company.city} /> }
        { company.state && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.state')} value={company.state} /> }
        { company.zip && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.zip')} value={company.zip} /> }
        { company.address && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.address')} value={company.address} /> }
      </SectionSC>
      <SectionSC>
        { company.phone && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.phone')} value={company.phone.value} /> }
        { company.email && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.email')} value={company.email} /> }
      </SectionSC>
      <SectionSC>
        { company.vatCode && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.vatCode')} value={company.vatCode} /> }
        { company.vatNumber && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.vatNumber')} value={company.vatNumber} /> }
      </SectionSC>
      <SectionSC>
        { company.directorName && <CrewListingCompanyPreviewItem label={t('CrewListingCompanyPreview.directorName')} value={company.directorName} /> }
      </SectionSC>
    </ContainerSC>
  );
}

CrewListingCompanyPreview.propTypes = {
  company: CompanyShape.isRequired,
  className: PropTypes.string,
};

export default CrewListingCompanyPreview;
