import dynamic from 'next/dynamic';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import LayoutCms from 'components/layout/cms/LayoutCms';
import useEmailTemplateForm from 'hooks/cms/useEmailTemplateForm';

const EmailTemplateForm = dynamic(import('components/cms/email/EmailTemplateForm'), { ssr: false });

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
