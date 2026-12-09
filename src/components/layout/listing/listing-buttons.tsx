import { ChevronLeft } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import type { DraftSaveOptions } from 'hooks/listings/use-listing';
import { primaryButtonClass } from 'components/general/button/button-class';

type Props = { isFirstStep?: boolean; isLastStep?: boolean; onSubmit: (options: DraftSaveOptions) => void };

const ListingButtons = ({ isFirstStep, isLastStep, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between gap-3">
      {!isFirstStep ? (
        <button
          type="button"
          onClick={() => onSubmit({ navigation: 'back' })}
          className="inline-flex h-11 cursor-pointer items-center gap-1 rounded-control border-0 bg-transparent px-2 font-sans text-[15px] font-semibold text-ink hover:bg-tint"
        >
          <ChevronLeft className="size-4" aria-hidden />
          {t('business.listing.profile.back')}
        </button>
      ) : <span />}
      {isLastStep ? (
        <button type="submit" className={`${primaryButtonClass} px-6`}>{t('business.listing.profile.submit')}</button>
      ) : (
        <button type="button" onClick={() => onSubmit({ navigation: 'next' })} className={`${primaryButtonClass} px-8`}>
          {t('business.listing.profile.next')}
        </button>
      )}
    </div>
  );
};

export default ListingButtons;
