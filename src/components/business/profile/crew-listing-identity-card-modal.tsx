import useI18n from 'i18n/use-i18n';
import Button from '@mui/material/Button';
import Modal from 'components/layout/modal/modal';
import { useState, MouseEvent } from 'react';
import Typography from '@mui/material/Typography';
import type { IdentityCardValues } from 'utils/helpers/listing/crew-helpers';
import CrewListingIdentityCardImageField from 'components/business/profile/crew-listing-identity-card-image-field';
import styles from 'components/business/profile/crew-listing-identity-card-modal.module.scss';

type Props = {
  isOpen: boolean;
  errors?: {
    front?: string;
    back?: string;
  };
  updateErrors: (errors: { front?: string; back?: string }) => void;
  handleClose: () => void;
  onSubmit: (values: IdentityCardValues) => void;
};

const CrewListingIdentityCardModal = ({ isOpen, errors, updateErrors, handleClose, onSubmit }: Props) => {
  const { t } = useI18n();
  const [idFront, setIdFront] = useState<File>();
  const [idBack, setIdBack] = useState<File>();

  const _handleClose = (event: MouseEvent<HTMLButtonElement>, reason?: 'backdropClick' | 'escapeKeyDown') => {
    if (reason === 'backdropClick' || reason === 'escapeKeyDown') return;
    setIdFront(undefined);
    setIdBack(undefined);
    handleClose();
  };

  const _onSubmit = () => {
    onSubmit({
      front: idFront,
      back: idBack,
    });
  };

  const updateFront = (file: File) => {
    setIdFront(file);
    updateErrors({ front: undefined });
  };

  const updateBack = (file: File) => {
    setIdBack(file);
    updateErrors({ back: undefined });
  };

  return (
    <Modal open={isOpen} onClose={_handleClose}>
      <div className={styles.container}>
        <Typography variant="h5" sx={{ textAlign: 'center' }}>
          {t('listing.crew.identity.card.title')}
        </Typography>
        <CrewListingIdentityCardImageField title={t('listing.crew.identity.card.front')} updateFile={updateFront} />
        {!!errors?.front && <span className={styles.errorMessage}>{t(errors.front)}</span>}
        <CrewListingIdentityCardImageField title={t('listing.crew.identity.card.back')} updateFile={updateBack} />
        {!!errors?.back && <span className={styles.errorMessage}>{t(errors.back)}</span>}
        <div className={styles.actions}>
          <Button type="button" variant="contained" color="error" onClick={_handleClose}>
            Cancel
          </Button>
          <Button type="button" variant="contained" color="primary" onClick={_onSubmit}>
            Submit
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CrewListingIdentityCardModal;
