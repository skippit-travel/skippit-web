import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import styled from 'styled-components';

const ButtonsSC = styled.div`
  padding: ${props => props.theme.space.xsmall};
  display:flex;
  justify-content:space-between;
  margin-top: auto;
`;
const ButtonsLeftSC = styled.div`
  display:flex;
  justify-content:flex-start;
`;
const ButtonsRightSC = styled.div`
  display:flex;
  justify-content:flex-end;
`;

const ListingButtons = ({ onSubmit, showNext, onBack, onSkip }) => {
  const { t } = useI18n();
  return (
    <ButtonsSC>
      <ButtonsLeftSC>
        {
          onBack && (
            <Button
              type="button"
              size="large"
              variant="outlined"
              onClick={onBack}
            >
              {t('business.listing.profile.back')}
            </Button>
          )
        }
      </ButtonsLeftSC>
      <ButtonsRightSC>
        {
          onSkip && (
            <Button
              type="button"
              size="large"
              onClick={onSkip}
            >
              {t('business.listing.profile.skip')}
            </Button>
          )
        }
        {
          showNext && (
            <Button
              type="button"
              size="large"
              color="primary"
              variant="contained"
              style={{ marginLeft: '10px' }}
              onClick={onSubmit}
            >
              {t('business.listing.profile.next')}
            </Button>
          )
        }
      </ButtonsRightSC>
    </ButtonsSC>
  );
};

ListingButtons.propTypes = {
  onSubmit: PropTypes.func,
  showNext: PropTypes.bool,
  onBack: PropTypes.func,
  onSkip: PropTypes.func,
};

ListingButtons.defaultProps = {
  onSubmit: undefined,
  showNext: true,
  onBack: undefined,
  onSkip: undefined,
};

export default ListingButtons;
