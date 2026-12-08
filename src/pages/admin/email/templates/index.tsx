import useSWR from 'swr';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import EmailTemplates from 'components/cms/email/EmailTemplates';
import { EmailTemplateDef } from 'utils/shapes/cms/email-shapes';

const EmailTemplatesPage = () => {
  const { data: events = [] } = useSWR<string[]>([paths.adminEmailEvents, { filter: 'nonset' }]);
  const { data: templates = [], mutate } = useSWR<EmailTemplateDef[]>(paths.adminEmailTemplates);

  async function onDelete(id: number) {
    await api.del(paths.adminEmailTemplate(id));
    await mutate();
  }

  return (
    <LayoutCms>
      <EmailTemplates events={events} templates={templates} onDelete={onDelete} />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplatesPage, [Permission.ADMIN]);
