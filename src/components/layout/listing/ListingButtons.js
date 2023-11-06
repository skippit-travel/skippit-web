import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import styled from 'styled-components';

const ButtonsSC = styled.div`
  display:flex;
  justify-content:space-between;
`;
const ButtonsLeftSC = styled.div`
  display:flex;
  justify-content:flex-start;
  gap: ${props => props.theme.space.small};
`;
const ButtonsRightSC = styled.div`
  display:flex;
  justify-content:flex-end;
  gap: ${props => props.theme.space.small};
`;

const ListingButtons = ({ back, next, isSubmit, onSubmit, onSaveExit }) => {
  const { t } = useI18n();
  return (
    <ButtonsSC>
      <ButtonsLeftSC>
        {
          back && (
            <Button
              type="button"
              size="small"
              variant="outlined"
              onClick={() => onSubmit(back)}
            >
              {t('business.listing.profile.back')}
            </Button>
          )
        }
      </ButtonsLeftSC>
      <ButtonsRightSC>
        <Button onClick={onSaveExit}>
          {t('business.listing.profile.save.exit')}
        </Button>
        {
          next && !isSubmit && (
            <Button
              type="button"
              size="small"
              color="primary"
              variant="contained"
              onClick={() => onSubmit(next)}
            >
              {t('business.listing.profile.next')}
            </Button>
          )
        }
        {
          isSubmit && (
            <Button
              type="submit"
              size="small"
              color="primary"
              variant="contained"
            >
              {t('business.listing.profile.submit')}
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
  isSubmit: PropTypes.bool,
  onSubmit: PropTypes.func.isRequired,
  onSaveExit: PropTypes.func.isRequired,
};

ListingButtons.defaultProps = {
  back: undefined,
  next: undefined,
  isSubmit: false,
};

export default ListingButtons;
