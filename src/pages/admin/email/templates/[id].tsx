import dynamic from 'next/dynamic';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import LayoutCms from 'components/layout/cms/layout-cms';
import useEmailTemplateForm from 'hooks/cms/use-email-template-form';

const EmailTemplateForm = dynamic(import('components/cms/email/email-template-form'), { ssr: false });

const EmailTemplateFormPage = () => {
  const { locales, template, onSubmit } = useEmailTemplateForm();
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
