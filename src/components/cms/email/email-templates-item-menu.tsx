import Link from 'next/link';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ROUTES from 'utils/vars/routes';
import ListItemMenu from 'components/general/list/list-item-menu';

type Props = {
  template: number,
  onDelete: (id: number) => void,
};

const EmailTemplatesItemMenu = ({ template, onDelete }: Props) => (
  <ListItemMenu>
    <MenuItem component={Link} href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${template}`}>
      <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
      Edit
    </MenuItem>
    <MenuItem component={Link} href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${template}`}>
      <ListItemIcon><VisibilityIcon fontSize="small" /></ListItemIcon>
      Test
    </MenuItem>
    <MenuItem onClick={() => onDelete(template)}>
      <ListItemIcon><DeleteIcon fontSize="small" /></ListItemIcon>
      Delete
    </MenuItem>
  </ListItemMenu>
);

export default EmailTemplatesItemMenu;
