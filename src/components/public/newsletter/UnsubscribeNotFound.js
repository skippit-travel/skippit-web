import PropTypes from 'prop-types';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UnsubscribeNotFound = ({ t }) => (
  <ContainerSC>
    <Typography variant="h2">{t('newsletter.unsubscribe.not-found.title')}</Typography>
  </ContainerSC>
);

UnsubscribeNotFound.propTypes = {
  t: PropTypes.func.isRequired,
};


export default UnsubscribeNotFound;