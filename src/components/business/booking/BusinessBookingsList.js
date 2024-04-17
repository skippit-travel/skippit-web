import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import BusinessBookingsItemMenu from 'components/business/booking/BusinessBookingsItemMenu';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';

const BusinessBookingsList = ({ data = [] }) => {
  const { t } = useI18n();
  return (
    <List>
      <ListHeader hasMenu>
        <ListCell>{t('BusinessBookingsList.id')}</ListCell>
        <ListCell>{t('BusinessBookingsList.client')}</ListCell>
        <ListCell>{t('BusinessBookingsList.bookStatus')}</ListCell>
        <ListCell>{t('BusinessBookingsList.paymentStatus')}</ListCell>
        <ListCell>{t('BusinessBookingsList.eurocents')}</ListCell>
      </ListHeader>
      {
        data.map(item => (
          <ListItem key={item.id} hasMenu>
            <ListItemLink href={`${ROUTES.BUSINESS_BOOKINGS}/${item.id}`}>
              <ListCell>{item.id}</ListCell>
              <ListCell>{item.user.name}</ListCell>
              <ListCell>{item.bookStatus}</ListCell>
              <ListCell>{item.paymentStatus}</ListCell>
              <ListCell>&euro; {item.eurocents / 100}</ListCell>
            </ListItemLink>
            <BusinessBookingsItemMenu
              onApprove={() => {}}
              onReject={() => {}}
            />
          </ListItem>
        ))
      }
    </List>
  );
};

BusinessBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
};

export default BusinessBookingsList;