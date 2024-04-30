import { Permission, withAuth } from 'auth';
import useEmailTemplateForm from 'components/cms/email/useEmailTemplateForm';
import LayoutCms from 'components/layout/cms/LayoutCms';
import dynamic from 'next/dynamic';

const EmailTemplateForm = dynamic(import('components/cms/email/EmailTemplateForm'), { ssr: false });

const EmailTemplateFormPage = () => {
  const { error, locales, template, testPath, onSubmit } = useEmailTemplateForm();
  return (
    <LayoutCms>
      <EmailTemplateForm
        error={error}
        locales={locales}
        template={template}
        testPath={testPath}
        onSubmit={onSubmit}
      />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateFormPage, [Permission.ADMIN]);
