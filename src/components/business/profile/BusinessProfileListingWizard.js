import PropTypes from 'prop-types';
import styled from 'styled-components';
import BusinessProfileListingWizardAside from 'components/business/profile/BusinessProfileListingWizardAside';

const BusinessProfileListingWizardSC = styled.div`

`;

const BusinessProfileListingWizardAsideSC = styled(BusinessProfileListingWizardAside)`

`;

const BusinessProfileListingWizard = ({ children }) => (
  <BusinessProfileListingWizardSC>
    <BusinessProfileListingWizardAsideSC />
    {children}
  </BusinessProfileListingWizardSC>
);

BusinessProfileListingWizard.propTypes = {
  children: PropTypes.element.isRequired,
};

export default BusinessProfileListingWizard;
