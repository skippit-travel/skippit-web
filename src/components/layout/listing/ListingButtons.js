import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import styled from 'styled-components';

const ButtonsSC = styled.div`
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

const ListingButtons = ({ back, next, onSubmit }) => {
  const { t } = useI18n();
  return (
    <ButtonsSC>
      <ButtonsLeftSC>
        {
          back && (
            <Button
              type="button"
              size="large"
              variant="outlined"
              onClick={() => onSubmit(back)}
            >
              {t('business.listing.profile.back')}
            </Button>
          )
        }
      </ButtonsLeftSC>
      <ButtonsRightSC>
        {
          next && (
            <Button
              type="button"
              size="large"
              color="primary"
              variant="contained"
              style={{ marginLeft: '10px' }}
              onClick={() => onSubmit(next)}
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
  back: PropTypes.string,
  next: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
};

ListingButtons.defaultProps = {
  back: undefined,
  next: undefined,
};

export default ListingButtons;
