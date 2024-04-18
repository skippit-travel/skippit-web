import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';

const UserBookingsList = ({ data = [] }) => {
  const { t } = useI18n();
  return (
    <List>
      <ListHeader>
        <ListCell>{t('UserBookingsList.id')}</ListCell>
        <ListCell>{t('UserBookingsList.crew')}</ListCell>
        <ListCell>{t('UserBookingsList.bookStatus')}</ListCell>
        <ListCell>{t('UserBookingsList.paymentStatus')}</ListCell>
        <ListCell>{t('UserBookingsList.eurocents')}</ListCell>
      </ListHeader>
      {
        data.map(item => (
          <ListItem key={item.id}>
            <ListItemLink href={`${ROUTES.BOOKINGS}/${item.id}`}>
              <ListCell>{item.id}</ListCell>
              <ListCell>{item.crew.name}</ListCell>
              <ListCell>{item.bookStatus}</ListCell>
              <ListCell>{item.paymentStatus}</ListCell>
              <ListCell>&euro; {item.eurocents / 100}</ListCell>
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