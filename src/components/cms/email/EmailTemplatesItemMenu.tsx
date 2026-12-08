import ROUTES from 'utils/vars/routes';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { ListItemMenu } from 'components/general/list';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { MenuItemLink, MenuItemButton } from 'components/general/menu/menu-items';

type Props = {
  template: number,
  onDelete: (id: number) => void,
};

const EmailTemplatesItemMenu = ({ template, onDelete }: Props) => (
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

export default EmailTemplatesItemMenu;
