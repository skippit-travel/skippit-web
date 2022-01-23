import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.xlarge};
`;
const AccountTypeSC = styled.div`
  &:not(:last-child) {
    margin-bottom: ${props => props.theme.space.large};
  }
`;

const OtherDescription = ({ className }) => {
  const { t } = useI18n();
  return (
    <ContainerSC className={className}>
      <AccountTypeSC>
        <Typography color="inherit" align="center" variant="h4" marked="center">
          {t('auth.register.deckhand.title')}
        </Typography>
        <Typography color="inherit" variant="body1">
          {t('auth.register.deckhand.description')}
        </Typography>
      </AccountTypeSC>
      <AccountTypeSC>
        <Typography color="inherit" align="center" variant="h4" marked="center">
          {t('auth.register.hostess.title')}
        </Typography>
        <Typography color="inherit" variant="body1">
          {t('auth.register.hostess.description')}
        </Typography>
      </AccountTypeSC>
      <AccountTypeSC>
        <Typography color="inherit" align="center" variant="h4" marked="center">
          {t('auth.register.cook.title')}
        </Typography>
        <Typography color="inherit" variant="body1">
          {t('auth.register.cook.description')}
        </Typography>
      </AccountTypeSC>
    </ContainerSC>
  );
};

OtherDescription.propTypes = {
  className: PropTypes.string,
};

export default OtherDescription;
