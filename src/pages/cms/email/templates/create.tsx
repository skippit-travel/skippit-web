import dynamic from 'next/dynamic';
import { Permission, withAuth } from 'auth';
import LayoutCms from 'components/layout/cms/LayoutCms';
import useEmailTemplateForm from 'components/cms/email/useEmailTemplateForm';

const EmailTemplateForm = dynamic(import('components/cms/email/EmailTemplateForm'), { ssr: false });

const EmailTemplateFormPage = () => {
  const { error, locales, template, onSubmit } = useEmailTemplateForm();
  return (
    <LayoutCms>
      <EmailTemplateForm
        locales={locales}
        template={template}
        onSubmit={onSubmit}
      />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateFormPage, [Permission.ADMIN]);
