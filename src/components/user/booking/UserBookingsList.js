import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';

const UserBookingsList = ({ data = [] }) => {
  const { t } = useI18n();
  return (
    <List>
      <ListHeader>
        <ListCell>{t('UserBookingsList.id')}</ListCell>
        <ListCell>{t('UserBookingsList.crew')}</ListCell>
        <ListCell>{t('UserBookingsList.guests')}</ListCell>
        <ListCell>{t('UserBookingsList.eurocents')}</ListCell>
        <ListCell>{t('UserBookingsList.bookStatus')}</ListCell>
        <ListCell>{t('UserBookingsList.paymentStatus')}</ListCell>
      </ListHeader>
      {
        data.map(item => (
          <ListItem key={item.id}>
            <ListItemLink href={`${ROUTES.BOOKINGS}/${item.id}`}>
              <ListCell>{item.id}</ListCell>
              <ListCell>{item.crew.name}</ListCell>
              <ListCell>{item.guests ?? 'N/A'}</ListCell>
              <ListCell>{formatCurrency(item.total ? item.total / 100 : 0)}</ListCell>
              <ListCell>{item.bookStatus}</ListCell>
              <ListCell>{item.paymentStatus}</ListCell>
            </ListItemLink>
          </ListItem>
        ))
      }
    </List>
  );
};

UserBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
};

export default UserBookingsList;