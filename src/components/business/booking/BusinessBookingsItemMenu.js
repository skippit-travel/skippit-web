import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { ListItemMenu } from 'components/general/list';
import { MenuItemButton } from 'components/general/menu';

const BusinessBookingsItemMenu = ({ onApprove, onReject }) => {
  const { t } = useI18n();
  return (
    <ListItemMenu>
      <MenuItemButton
        // icon={DeleteIcon}
        onClick={onApprove}
      >
        {t('BusinessBookingsItemMenu.approve')}
      </MenuItemButton>
      <MenuItemButton
        // icon={DeleteIcon}
        onClick={onReject}
      >
        {t('BusinessBookingsItemMenu.reject')}
      </MenuItemButton>
    </ListItemMenu>
  );
}

BusinessBookingsItemMenu.propTypes = {
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired
};

export default BusinessBookingsItemMenu;
