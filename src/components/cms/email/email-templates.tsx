import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Link from 'next/link';
import MenuItem from '@mui/material/MenuItem';
import ButtonMenu from 'components/general/menu/button-menu';
import { EmailTemplateDef } from 'utils/shapes/cms/email-shapes';
import EmailTemplatesItemMenu from 'components/cms/email/email-templates-item-menu';
import List from 'components/general/list/list';
import ListHeader from 'components/general/list/list-header';
import ListItem from 'components/general/list/list-item';
import ListItemLink from 'components/general/list/list-item-link';
import ListCell from 'components/general/list/list-cell';
import styles from 'components/cms/email/email-templates.module.scss';

type Props = {
  events: string[];
  templates: EmailTemplateDef[];
  onDelete: (id: number) => void;
};

const EmailTemplates = ({ events, templates, onDelete }: Props) => {
  const { t } = useI18n();
  return (
    <div>
      <div className={styles.actions}>
        <ButtonMenu
          buttonChildren="New Template"
          buttonSx={{ marginLeft: 'auto' }}
        >
          {
            events.map(event => (
              <MenuItem key={event}>
                <Link href={{ pathname: ROUTES.CMS_EMAIL_TEMPLATES_CREATE, query: { event } }} className={styles.link}>{event}</Link>
              </MenuItem>
            ))
          }
        </ButtonMenu>
      </div>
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
};

export default EmailTemplates;
