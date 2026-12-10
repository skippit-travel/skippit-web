import { useState } from 'react';
import { Award } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import SelectInput from 'components/general/inputs/select-input';
import ImageDropField from 'components/general/photo/image-drop-field';
import { useNotification } from 'components/general/notification';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import type QualificationDef from 'utils/shapes/commons/qualification-def';

export type NewQualification = { file: File; qualification?: number; other?: string };

type Props = {
  isOpen: boolean;
  translationCode: string;
  options: QualificationDef[];
  onAddQualification: (values: NewQualification) => Promise<void>;
  close: () => void;
};

const OTHER = 'other';

const AddQualificationModal = ({ isOpen, translationCode, options, onAddQualification, close }: Props) => {
  const { t } = useI18n();
  const [qualification, setQualification] = useState<number | typeof OTHER | ''>('');
  const [other, setOther] = useState('');
  const [photo, setPhoto] = useState<File>();
  const { notifyError } = useNotification();
  const selectOptions = [
    ...options.map(option => ({ value: option.id, label: option.title })),
    { value: OTHER, label: t('listing.crew.licence.other') },
  ];
  const isValid = Boolean(photo) && (typeof qualification === 'number' || (qualification === OTHER && other.trim() !== ''));

  return (
    <Modal open={isOpen} onClose={close} title={t(`listing.crew.licence.${translationCode}.modal.title`)}>
      <form
        noValidate
        className="flex flex-col gap-5"
        onSubmit={event => {
          event.preventDefault();
          if (!photo || !isValid) return;
          onAddQualification({
            file: photo,
            qualification: typeof qualification === 'number' ? qualification : undefined,
            other: qualification === OTHER ? other : undefined,
          }).then(close, () => notifyError('upload.failed'));
        }}
      >
        <SelectInput
          name="qualification"
          label={t(`listing.crew.licence.${translationCode}.modal.select`)}
          placeholder={t('listing.crew.licence.select')}
          options={selectOptions}
          value={qualification}
          onChange={value => setQualification(value === OTHER ? OTHER : Number(value))}
        />
        {qualification === OTHER && (
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-ink">{t(`listing.crew.licence.${translationCode}.other`)}</span>
            <input name="other" value={other} onChange={event => setOther(event.target.value)} className={`${controlClass()} h-12`} />
          </label>
        )}
        <ImageDropField
          title={t(`listing.crew.licence.${translationCode}.modal.upload.description`)}
          hint={t(`listing.crew.licence.${translationCode}.modal.upload.extensions`)}
          icon={Award}
          onDrop={setPhoto}
        />
        <ModalActions>
          <button type="button" onClick={close} className={secondaryButtonClass}>{t('settings.cancel')}</button>
          <button type="submit" disabled={!isValid} className={primaryButtonClass}>{t('listing.crew.licence.add')}</button>
        </ModalActions>
      </form>
    </Modal>
  );
};

export default AddQualificationModal;
