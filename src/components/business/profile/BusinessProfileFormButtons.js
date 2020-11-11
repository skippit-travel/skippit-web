import PropTypes from 'prop-types';
import styled from 'styled-components';
import Button from 'components/general/button';

const ButtonsSC = styled.div`
  margin-top:40px;
  display:flex;
  justify-content:space-between;
`;
const ButtonsLeftSC = styled.div`
  display:flex;
  justify-content:flex-start;
`;
const ButtonsRightSC = styled.div`
  display:flex;
  justify-content:flex-end;
`;

const BusinessProfileFormButtons = ({ onBack, onSkip, t }) => (
  <ButtonsSC>
    <ButtonsLeftSC>
      {
        onBack && <Button type="button" onClick={onBack}>{t('business.listing.profile.back')}</Button>
      }
    </ButtonsLeftSC>
    <ButtonsRightSC>
      {
        onSkip && <Button type="button" onClick={onSkip}>{t('business.listing.profile.skip')}</Button>
      }
      <Button type="submit" style={{ marginLeft: '10px' }}>{t('business.listing.profile.next')}</Button>
    </ButtonsRightSC>
  </ButtonsSC>
);

BusinessProfileFormButtons.propTypes = {
  onBack: PropTypes.func,
  onSkip: PropTypes.func,
  t: PropTypes.func.isRequired,
};

BusinessProfileFormButtons.defaultProps = {
  onBack: undefined,
  onSkip: undefined,
};

export default BusinessProfileFormButtons;
