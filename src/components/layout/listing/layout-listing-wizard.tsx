import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import type { NestedRecord } from 'utils/object-utils';
import type { DraftSaveOptions } from 'hooks/listings/use-listing';
import CrewStep from 'utils/vars/product/crew/crew-step';
import ListingNav from 'components/layout/listing/listing-nav';
import ListingButtons from 'components/layout/listing/listing-buttons';
import type { ListingStep, ListingSteps } from 'utils/helpers/listing/listing-types';
import { secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  tabTitle: string;
  headerTitle?: string;
  errors?: NestedRecord;
  steps: ListingSteps;
  currentStep?: ListingStep;
  lastVisitedStep: CrewStep;
  onSaveExit?: () => void;
  onDraftSave: (options: DraftSaveOptions) => void;
  children: ReactNode;
};

const LayoutListingWizard = ({
  tabTitle,
  headerTitle = '',
  errors,
  steps,
  currentStep,
  lastVisitedStep,
  onSaveExit,
  onDraftSave,
  children,
}: Props) => {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body">
      <Head>
        <title>{tabTitle}</title>
      </Head>
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-page items-center gap-3 px-4 sm:px-6 lg:px-12">
          <Link href={ROUTES.HOME} className="flex shrink-0">
            <Image src="/img/logo.svg" alt="Skippit" width={107} height={24} priority />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Link href={ROUTES.BUSINESS_LISTINGS} className="hidden px-3 text-[15px] font-semibold text-muted no-underline hover:text-ink sm:inline">
              {t('business.listing.profile.cancel')}
            </Link>
            <button type="button" onClick={onSaveExit} className={secondaryButtonClass}>
              {t('business.listing.profile.save.exit')}
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-page flex-1 flex-col gap-8 px-4 py-6 sm:px-6 lg:flex-row lg:gap-16 lg:px-12 lg:py-12">
        <ListingNav
          steps={steps}
          currentStep={currentStep}
          lastVisitedStep={lastVisitedStep}
          errors={errors}
          onSubmit={onDraftSave}
          className="lg:sticky lg:top-28 lg:w-60 lg:shrink-0 lg:self-start"
        />
        <main className="w-full max-w-2xl min-w-0 flex-1">
          {headerTitle && <h1 className="m-0 mb-8 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{headerTitle}</h1>}
          {children}
        </main>
      </div>
      <footer className="sticky bottom-0 z-20 border-t border-line bg-white">
        <div className="mx-auto max-w-page px-4 py-3 sm:px-6 lg:px-12">
          <ListingButtons
            isFirstStep={currentStep && steps[currentStep].isFirst}
            isLastStep={currentStep && steps[currentStep].isLast}
            onSubmit={onDraftSave}
          />
        </div>
      </footer>
    </div>
  );
};

export default LayoutListingWizard;
