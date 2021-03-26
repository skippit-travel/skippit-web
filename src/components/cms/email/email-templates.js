import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import { EmailTemplateShape } from 'utils/shapes/cms/email-shapes';
import AddIcon from '@material-ui/icons/Add';
import Link from 'components/general/link/Link';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';
import EmailTemplatesItemMenu from 'components/cms/email/email-templates-item-menu';
import styled from 'styled-components';

const ActionsSC = styled.div`
  display: flex;
`;
const NewButtonSC = styled(Link)`
  margin-left: auto;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 5px 15px;
  border-radius: 4px;
  color: white;
  background-color: #28282a;
  box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%),
              0 2px 2px 0px rgb(0 0 0 / 14%),
              0 1px 5px 0px rgb(0 0 0 / 12%);
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  &:hover {
    background-color: #303f9f;
  }
`;

const EmailTemplates = ({ templates, onDelete, t }) => (
  <div>
    <ActionsSC>
      <NewButtonSC href={ROUTES.CMS_EMAIL_TEMPLATES_CREATE}>
        <AddIcon />
        New Template
      </NewButtonSC>
    </ActionsSC>
    <List>
      <ListHeader hasMenu>
        <ListCell>{t('admin.email.templates.id')}</ListCell>
        <ListCell>{t('admin.email.templates.event')}</ListCell>
        <ListCell>{t('admin.email.templates.subject')}</ListCell>
      </ListHeader>
      {
        templates.map(template => (
          <ListItem key={template.id} hasMenu>
            <ListItemLink href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${template.id}`}>
              <ListCell>{template.id}</ListCell>
              <ListCell>{template.event}</ListCell>
              <ListCell>{template.translations?.en?.subject}</ListCell>
            </ListItemLink>
            <EmailTemplatesItemMenu
              template={template.id}
              onDelete={onDelete}
            />
          </ListItem>
        ))
      }
    </List>
  </div>
);

EmailTemplates.propTypes = {
  templates: PropTypes.arrayOf(EmailTemplateShape).isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default EmailTemplates;
