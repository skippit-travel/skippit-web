import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import { EmailTemplateShape } from 'utils/shapes/cms/email-shapes';
import { List, ListHeader, ListItem, ListCell } from 'components/general/list';

const EmailTemplates = ({ templates, onDelete, t }) => (
  <List>
    <ListHeader>
      <ListCell>{t('admin.email.templates.id')}</ListCell>
      <ListCell>{t('admin.email.templates.event')}</ListCell>
      <ListCell>{t('admin.email.templates.subject')}</ListCell>
    </ListHeader>
    {
      templates.map(template => (
        <ListItem key={template.id} href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${template.id}`}>
          <ListCell>{template.id}</ListCell>
          <ListCell>{template.event}</ListCell>
          <ListCell>{template.translations?.[0]?.subject}</ListCell>
          {/*<span>{template.translations?.en?.subject}</span>*/}
        </ListItem>
      ))
    }
  </List>
);

EmailTemplates.propTypes = {
  templates: PropTypes.arrayOf(EmailTemplateShape).isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default EmailTemplates;
