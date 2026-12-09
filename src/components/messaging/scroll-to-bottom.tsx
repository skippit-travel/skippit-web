import { ArrowDown } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

type Props = { show?: boolean; isNew?: boolean; scrollToBottom: () => void };

const ScrollToBottom = ({ show = false, isNew = false, scrollToBottom }: Props) => {
  const { t } = useI18n();
  if (!show) return null;
  return (
    <div className="relative flex h-0 justify-center">
      <button
        type="button"
        onClick={scrollToBottom}
        aria-label={isNew ? undefined : t('ScrollToBottom.label')}
        className={`absolute -top-14 flex h-10 cursor-pointer items-center justify-center rounded-full font-sans text-sm font-semibold shadow-raised ${isNew ? 'border-0 bg-primary px-4 text-white' : 'w-10 border border-line bg-white text-ink'}`}
      >
        {isNew ? t('ScrollToBottom.new') : <ArrowDown className="size-4" aria-hidden />}
      </button>
    </div>
  );
};

export default ScrollToBottom;
