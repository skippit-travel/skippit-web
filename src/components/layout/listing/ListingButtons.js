import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import styles from 'components/layout/listing/ListingButtons.module.css';

const ListingButtons = ({ isFirstStep = false, isLastStep = false, onSubmit, onSaveExit }) => {
  const { t } = useI18n();
  return (
    (<div className={styles.buttons}>
      <div className={styles.buttonsLeft}>
        {isFirstStep === false && ( // we specifically want isFirstStep to be false. if it's undefined, do not show button at all
          (<Button type="button" size="small" variant="outlined" onClick={() => onSubmit({ navigation: 'back' })}>
            {t('business.listing.profile.back')}
          </Button>)
        )}
      </div>
      <div className={styles.buttonsRight}>
        {/*<Button onClick={onSaveExit}>{t('business.listing.profile.save.exit')}</Button>*/}
        {isLastStep === false && ( // we specifically want isLastStep to be false. if it's undefined, do not show button at all
          (<Button type="button" size="medium" color="primary" variant="contained" onClick={() => onSubmit({ navigation: 'next' })}>
            {t('business.listing.profile.next')}
          </Button>)
        )}
        {isLastStep && (
          <Button type="submit" size="medium" color="primary" variant="contained">
            {t('business.listing.profile.submit')}
          </Button>
        )}
      </div>
    </div>)
  );
};

ListingButtons.propTypes = {
  isFirstStep: PropTypes.bool,
  isLastStep: PropTypes.bool,
  onSubmit: PropTypes.func.isRequired,
  onSaveExit: PropTypes.func.isRequired,
};

export default ListingButtons;
