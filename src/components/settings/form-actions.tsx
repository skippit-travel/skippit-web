import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

type Props = { backHref: string; submitLabel: string };

const FormActions = ({ backHref, submitLabel }: Props) => {
  const { t } = useI18n();
  return (
    <div className="mt-2 flex items-center justify-between gap-4 border-t border-line pt-6">
      <Link href={backHref} className="inline-flex items-center gap-1 text-[15px] font-medium text-muted no-underline hover:text-ink">
        <ChevronLeft className="size-4" aria-hidden />
        {t('general.navigate.back')}
      </Link>
      <button type="submit" className="h-12 cursor-pointer rounded-control border-0 bg-primary px-8 font-sans text-base font-semibold text-white hover:bg-primary-hover">
        {submitLabel}
      </button>
    </div>
  );
};

export default FormActions;
