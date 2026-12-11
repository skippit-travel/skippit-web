import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import EmailTemplates from 'components/cms/email/email-templates';
import { EmailTemplateDef } from 'utils/shapes/cms/email-shapes';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import type * as Api from 'utils/shapes/api-types';

const NO_EVENTS: string[] = [];
const NO_TEMPLATES: EmailTemplateDef[] = [];

const EmailTemplatesPage = () => {
  const { t } = useI18n();
  const { data: events = NO_EVENTS, mutate: mutateEvents } = useSWR<Api.EmailEvent[]>([paths.adminEmailEvents, { filter: 'nonset' }]);
  const { data: templates = NO_TEMPLATES, mutate } = useSWR<EmailTemplateDef[]>(paths.adminEmailTemplates);

  const onDelete = (id: number) => showConfirmationModal({ message: t('admin.email.templates.delete.confirm') }).then(
    async () => {
      await api.del(paths.adminEmailTemplate(id));
      await Promise.all([mutate(), mutateEvents()]);
    },
    () => {}
  );

  return (
    <LayoutCms title={t('admin.nav.emailTemplates')}>
      <EmailTemplates events={events} templates={templates} onDelete={onDelete} />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplatesPage, [Permission.ADMIN]);
