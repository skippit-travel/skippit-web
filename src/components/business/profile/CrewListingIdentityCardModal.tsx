import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import { useState, useCallback, MouseEvent } from 'react';
import Typography from 'components/general/typography/Typography';
import CrewListingIdentityCardImageField from 'components/business/profile/CrewListingIdentityCardImageField';
import styles from 'components/business/profile/CrewListingIdentityCardModal.module.css';

type Props = {
  isOpen: boolean;
  errors?: {
    front?: string;
    back?: string;
  };
  updateErrors: (errors: object) => void;
  handleClose: () => void;
  onSubmit: (values: object) => void;
};

const CrewListingIdentityCardModal = ({ isOpen, errors, updateErrors, handleClose, onSubmit }: Props) => {
  const { t } = useI18n();
  const [idFront, setIdFront] = useState<File>();
  const [idBack, setIdBack] = useState<File>();

  // MouseEventHandler<HTMLButtonElement>
  const _handleClose = useCallback(
    (event: MouseEvent<HTMLButtonElement>, reason?: 'backdropClick' | 'escapeKeyDown') => {
      if (reason === 'backdropClick' || reason === 'escapeKeyDown') return;
      setIdFront(undefined);
      setIdBack(undefined);
      handleClose();
    },
    [handleClose]
  );

  const _onSubmit = useCallback(() => {
    onSubmit({
      front: idFront,
      back: idBack,
    });
  }, [idFront, idBack, onSubmit]);

  const updateFront = useCallback(
    (file: File) => {
      setIdFront(file);
      updateErrors({ front: undefined });
    },
    [updateErrors]
  );

  const updateBack = useCallback(
    (file: File) => {
      setIdBack(file);
      updateErrors({ back: undefined });
    },
    [updateErrors]
  );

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
