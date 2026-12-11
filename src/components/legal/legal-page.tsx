import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';

const LegalPage = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => {
  const { t } = useI18n();
  return (
    <LayoutDefault title={t('meta.legal.title', { title })} description={t(description)}>
      <article className="mx-auto w-full max-w-3xl text-base leading-relaxed text-body [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_li]:mt-1.5 [&_p]:mt-4 [&_p]:mb-0 [&_ul]:mt-3 [&_ul]:mb-0 [&_ul]:list-disc [&_ul]:pl-6">
        <LayoutTitle title={title} />
        {children}
      </article>
    </LayoutDefault>
  );
};

export default LegalPage;
