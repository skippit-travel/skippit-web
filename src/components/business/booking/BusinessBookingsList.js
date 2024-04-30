import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import BusinessBookingTeaser from 'components/business/booking/BusinessBookingTeaser';
import styled from 'styled-components';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xsmall};
`;

const BusinessBookingsList = ({ data = [], onApprove, onReject }) => {
  const { t } = useI18n();

  const _onApprove = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.confirm'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onApprove(id))
      .catch(() => {});
  }, [onApprove, t]);

  const _onReject = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.reject'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onReject(id))
      .catch(() => {});
  }, [onReject, t]);

  return (
    <ContainerSC>
      {
        data.map(item => (
          <BusinessBookingTeaser
            key={item.id}
            id={item.id}
            client={item.user.name}
            guests={item.guests}
            amount={item.total ? item.total / 100 : 0}
            bookStatus={item.bookStatus}
            paymentStatus={item.paymentStatus}
            onApprove={() => _onApprove(item.id)}
            onReject={() => _onReject(item.id)}
          />
        ))
      }
    </ContainerSC>
  );
};

BusinessBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingsList;