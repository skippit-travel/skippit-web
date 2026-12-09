import dynamic from 'next/dynamic';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import LayoutCms from 'components/layout/cms/layout-cms';
import useEmailTemplateForm from 'hooks/cms/use-email-template-form';

const EmailTemplateForm = dynamic(import('components/cms/email/email-template-form'), { ssr: false });

const EmailTemplateFormPage = () => {
  const { t } = useI18n();
  const { error, locales, template, onSubmit } = useEmailTemplateForm();
  return (
    <LayoutCms title={t('admin.email.template.title')}>
      <EmailTemplateForm locales={locales} template={template} error={error} onSubmit={onSubmit} />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateFormPage, [Permission.ADMIN]);
