import { useState } from 'react';
import { IdCard } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import ImageDropField from 'components/general/photo/image-drop-field';
import type { IdentityCardValues } from 'utils/helpers/listing/crew-helpers';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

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
  const [front, setFront] = useState<File>();
  const [back, setBack] = useState<File>();

  const close = () => {
    setFront(undefined);
    setBack(undefined);
    handleClose();
  };

  return (
    <Modal open={isOpen} onClose={close} title={t('listing.crew.identity.card.title')} description={t('listing.crew.identity.card.description')} dismissible={false}>
      <ImageDropField
        title={t('listing.crew.identity.card.front')}
        hint={t('listing.crew.identity.card.extensions')}
        icon={IdCard}
        error={errors?.front && t(errors.front)}
        onDrop={file => {
          setFront(file);
          updateErrors({ front: undefined });
        }}
      />
      <ImageDropField
        title={t('listing.crew.identity.card.back')}
        hint={t('listing.crew.identity.card.extensions')}
        icon={IdCard}
        error={errors?.back && t(errors.back)}
        onDrop={file => {
          setBack(file);
          updateErrors({ back: undefined });
        }}
      />
      <ModalActions>
        <button type="button" onClick={close} className={secondaryButtonClass}>{t('settings.cancel')}</button>
        <button type="button" onClick={() => onSubmit({ front, back })} className={primaryButtonClass}>{t('listing.crew.identity.card.submit')}</button>
      </ModalActions>
    </Modal>
  );
};

export default CrewListingIdentityCardModal;
