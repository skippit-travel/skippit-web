import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import NumberField from 'components/general/inputs/NumberInput';
import Typography from 'components/general/typography/Typography';
import styles from 'components/general/availability/calendar/CostModal.module.css';

const CostModal = ({ isOpen, isMobile, handleClose, handleSubmit }) => {
  const { t } = useI18n();
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');

  const _handleSubmit = useCallback(() => {
    if (!amount || amount <= 0) return;
    setAmount('');
    setDiscount('');
    handleSubmit(Number(amount), Number(discount));
  }, [amount, discount, handleSubmit]);

  const _handleClose = () => {
    setAmount('');
    setDiscount('');
    handleClose();
  };

  return (
    <Modal visible={isOpen} handleClose={handleClose}>
      <div className={`${styles.container} ${isMobile ? styles.isMobile : ''}`}>
        <Typography variant="h5">{t('CostModal.title')}</Typography>
        <div className={`${styles.fields} ${isMobile ? styles.isMobile : ''}`}>
          <NumberField name="amount" label={t('CostModal.amount')} variant="outlined" value={amount} onChange={e => setAmount(e.target.value)} />
          <NumberField
            name="discount"
            label={t('CostModal.discount')}
            variant="outlined"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
          />
        </div>
        <div className={styles.actions}>
          <Button color="error" variant="contained" onClick={_handleClose}>
            {t('CostModal.cancel')}
          </Button>
          <Button color="primary" variant="contained" onClick={_handleSubmit} disabled={!amount || amount <= 0} className={styles.submit}>
            {t('CostModal.done')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

CostModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool,
  handleClose: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default CostModal;
