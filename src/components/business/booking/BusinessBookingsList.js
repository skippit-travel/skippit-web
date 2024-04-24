import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import ROUTES from 'utils/vars/routes';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import BusinessBookingsItemMenu from 'components/business/booking/BusinessBookingsItemMenu';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';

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
    <List>
      <ListHeader hasMenu>
        <ListCell>{t('BusinessBookingsList.id')}</ListCell>
        <ListCell>{t('BusinessBookingsList.client')}</ListCell>
        <ListCell>{t('BusinessBookingsList.guests')}</ListCell>
        <ListCell>{t('BusinessBookingsList.eurocents')}</ListCell>
        <ListCell>{t('BusinessBookingsList.bookStatus')}</ListCell>
        <ListCell>{t('BusinessBookingsList.paymentStatus')}</ListCell>
      </ListHeader>
      {
        data.map(item => (
          <ListItem key={item.id} hasMenu>
            <ListItemLink href={`${ROUTES.BUSINESS_BOOKINGS}/${item.id}`}>
              <ListCell>{item.id}</ListCell>
              <ListCell>{item.user.name}</ListCell>
              <ListCell>{item.guests ?? 'N/A'}</ListCell>
              <ListCell>&euro; {item.eurocents / 100}</ListCell>
              <ListCell>{item.bookStatus}</ListCell>
              <ListCell>{item.paymentStatus}</ListCell>
            </ListItemLink>
            <BusinessBookingsItemMenu
              onApprove={() => _onApprove(item.id)}
              onReject={() => _onReject(item.id)}
            />
          </ListItem>
        ))
      }
    </List>
  );
};

BusinessBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingsList;