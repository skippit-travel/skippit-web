import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import EditIcon from '@material-ui/icons/Edit';
import VisibilityIcon from '@material-ui/icons/Visibility';
import DeleteIcon from '@material-ui/icons/Delete';
import { ListItemMenu } from 'components/general/list';
import { MenuItemLink, MenuItemButton } from 'components/general/menu';

const EmailTemplatesItemMenu = ({ template, onDelete }) => (
  <ListItemMenu>
    <MenuItemLink
      icon={EditIcon}
      href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${template}`}
    >
      Edit
    </MenuItemLink>
    <MenuItemLink
      icon={VisibilityIcon}
      href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${template}`}
    >
      Test
    </MenuItemLink>
    <MenuItemButton
      icon={DeleteIcon}
      onClick={() => onDelete(template)}
    >
      Delete
    </MenuItemButton>
  </ListItemMenu>
);

EmailTemplatesItemMenu.propTypes = {
  template: PropTypes.number.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default EmailTemplatesItemMenu;
