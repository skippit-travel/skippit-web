import PropTypes from 'prop-types';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xxxsmall};
`;
const ValueSC = styled(Typography)`
  font-size: 14px;
  font-style: italic;
   color: ${props => props.theme.palette.primary.light};
`;

const CrewListingCompanyPreviewItem = ({ label, value }) => (
  <ContainerSC>
    <Typography variant="h6">{label}:</Typography>
    <ValueSC variant="span">{value}</ValueSC>
  </ContainerSC>
);

CrewListingCompanyPreviewItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default CrewListingCompanyPreviewItem;
