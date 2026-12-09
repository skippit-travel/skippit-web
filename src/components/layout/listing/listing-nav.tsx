import { Check } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import CrewStep from 'utils/vars/product/crew/crew-step';
import type { NestedRecord } from 'utils/object-utils';
import type { DraftSaveOptions } from 'hooks/listings/use-listing';
import { stepOrder, type ListingStep, type ListingSteps } from 'utils/helpers/listing/listing-types';

type Props = {
  steps: ListingSteps;
  currentStep?: ListingStep;
  lastVisitedStep: CrewStep;
  errors?: NestedRecord;
  onSubmit: (options: DraftSaveOptions) => void;
  className?: string;
};

const ListingNav = ({ steps, currentStep, lastVisitedStep, errors, onSubmit, className = '' }: Props) => {
  const { t } = useI18n();
  const lastVisitedOrder = stepOrder(steps, lastVisitedStep);
  return (
    <nav aria-label={t('listing.crew.steps')} className={className}>
      <ol className="m-0 grid list-none grid-cols-4 gap-2 p-0 lg:flex lg:flex-col lg:gap-1">
        {(Object.keys(steps) as ListingStep[]).map((stepKey, index) => {
          const isCurrent = stepKey === currentStep;
          const isVisited = lastVisitedOrder >= index + 1;
          const hasError = isVisited && Boolean(errors?.[stepKey]);
          const marker = hasError
            ? 'bg-danger text-white'
            : isVisited
              ? 'bg-primary text-white'
              : isCurrent ? 'border-2 border-primary bg-white text-primary' : 'border border-line bg-white text-muted';
          return (
            <li key={stepKey}>
              <button
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => onSubmit({ redirectStep: stepKey })}
                className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-control border-0 bg-transparent p-2 text-center font-sans text-xs font-semibold lg:flex-row lg:gap-3 lg:px-3 lg:py-2.5 lg:text-left lg:text-[15px] ${isCurrent ? 'text-ink lg:bg-tint' : 'text-muted hover:text-ink'}`}
              >
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${marker}`}>
                  {hasError ? '!' : isVisited && !isCurrent ? <Check className="size-4" aria-hidden /> : index + 1}
                </span>
                <span className={isCurrent ? '' : 'hidden sm:inline'}>{t(steps[stepKey].label)}</span>
                {hasError && <span className="sr-only">{t('listing.crew.step.error')}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default ListingNav;
