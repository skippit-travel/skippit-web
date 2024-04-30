import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { EmailTemplateShape } from 'utils/shapes/cms/email-shapes';
import Link from 'components/general/link/Link';
import { AddIcon } from 'components/general/icons';
import { MenuItem, ButtonMenu } from 'components/general/menu';
import EmailTemplatesItemMenu from 'components/cms/email/EmailTemplatesItemMenu';
import { List, ListHeader, ListItem, ListItemLink, ListCell } from 'components/general/list';
import styled from 'styled-components';

const ActionsSC = styled.div`
  display: flex;
`;
const LinkSC = styled(Link)`
  text-decoration: none;
`;

const EmailTemplates = ({ events, templates, onDelete }) => {
  const { t } = useI18n();
  return (
    <div>
      <ActionsSC>
        <ButtonMenu
          startIcon={<AddIcon />}
          buttonChildren="New Template"
          buttonSx={{ marginLeft: 'auto' }}
        >
          {
            events.map(event => (
              <MenuItem key={event}>
                <LinkSC href={{ pathname: ROUTES.CMS_EMAIL_TEMPLATES_CREATE, query: { event } }}>{event}</LinkSC>
              </MenuItem>
            ))
          }
        </ButtonMenu>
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
}

EmailTemplates.propTypes = {
  events: PropTypes.arrayOf(PropTypes.string).isRequired,
  templates: PropTypes.arrayOf(EmailTemplateShape).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default EmailTemplates;
