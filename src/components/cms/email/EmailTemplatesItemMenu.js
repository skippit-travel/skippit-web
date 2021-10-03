import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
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
