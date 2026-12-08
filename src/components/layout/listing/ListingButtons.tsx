import useI18n from 'i18n/useI18n';
import Button from '@mui/material/Button';
import type { DraftSaveOptions } from 'components/layout/listing/useListing';
import styles from 'components/layout/listing/ListingButtons.module.scss';

type Props = { isFirstStep?: boolean; isLastStep?: boolean; onSubmit: (options: DraftSaveOptions) => void };

const ListingButtons = ({ isFirstStep, isLastStep, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    (<div className={styles.buttons}>
      <div className={styles.buttonsLeft}>
        {!isFirstStep && (
          (<Button type="button" variant="outlined" onClick={() => onSubmit({ navigation: 'back' })}>
            {t('business.listing.profile.back')}
          </Button>)
        )}
      </div>
      <div className={styles.buttonsRight}>
        {!isLastStep && (
          (<Button type="button" color="primary" variant="contained" onClick={() => onSubmit({ navigation: 'next' })}>
            {t('business.listing.profile.next')}
          </Button>)
        )}
        {isLastStep && (
          <Button type="submit" color="primary" variant="contained">
            {t('business.listing.profile.submit')}
          </Button>
        )}
      </div>
    </div>)
  );
};


export default ListingButtons;
