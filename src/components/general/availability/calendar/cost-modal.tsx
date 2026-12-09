import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  isOpen: boolean;
  handleClose: () => void;
  handleSubmit: (amount: number, discount: number) => void;
};

const CostModal = ({ isOpen, handleClose, handleSubmit }: Props) => {
  const { t } = useI18n();
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');
  const isValid = Number(amount) > 0;

  const reset = () => {
    setAmount('');
    setDiscount('');
  };

  return (
    <Modal
      open={isOpen}
      onClose={() => {
        reset();
        handleClose();
      }}
      title={t('CostModal.title')}
      description={t('CostModal.description')}
    >
      <form
        noValidate
        className="flex flex-col gap-5"
        onSubmit={event => {
          event.preventDefault();
          if (!isValid) return;
          reset();
          handleSubmit(Number(amount), Number(discount));
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-ink">{t('CostModal.amount')}</span>
            <span className="relative flex">
              <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">&euro;</span>
              <input
                type="number"
                name="amount"
                inputMode="decimal"
                min={0}
                autoFocus
                value={amount}
                onChange={event => setAmount(event.target.value)}
                className={`${controlClass()} h-12 pl-8`}
              />
            </span>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-ink">{t('CostModal.discount')}</span>
            <span className="relative flex">
              <input
                type="number"
                name="discount"
                inputMode="numeric"
                min={0}
                max={100}
                value={discount}
                onChange={event => setDiscount(event.target.value)}
                className={`${controlClass()} h-12 pr-9`}
              />
              <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted">%</span>
            </span>
          </label>
        </div>
        <ModalActions>
          <button
            type="button"
            onClick={() => {
              reset();
              handleClose();
            }}
            className={secondaryButtonClass}
          >
            {t('CostModal.cancel')}
          </button>
          <button type="submit" disabled={!isValid} className={primaryButtonClass}>{t('CostModal.done')}</button>
        </ModalActions>
      </form>
    </Modal>
  );
};

export default CostModal;
