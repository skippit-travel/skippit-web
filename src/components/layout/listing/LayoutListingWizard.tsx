import Head from 'next/head';
import useI18n from 'i18n/useI18n';
import routes from 'utils/vars/routes';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import { useState, ReactNode } from 'react';
import type { NestedRecord } from 'utils/object-utils';
import type { DraftSaveOptions } from 'components/layout/listing/useListing';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import ListingNav from 'components/layout/listing/ListingNav';
import type { ListingStep, ListingSteps } from 'utils/helpers/listing/listing-types';
import ListingButtons from 'components/layout/listing/ListingButtons';
import styles from 'components/layout/listing/LayoutListingWizard.module.scss';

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
  onSaveExit = undefined,
  onDraftSave,
  children,
}: Props) => {
  const { t } = useI18n();
  const [isAsideHidden, setIsAsideHidden] = useState(false);

  return (
    <div className={`${styles.container} ${isAsideHidden ? 'isAsideHidden' : ''}`}>
      <Head>
        <title>{tabTitle}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <aside className={`${styles.aside} ${isAsideHidden ? 'isAsideHidden' : ''}`}>
        <header className={styles.asideHeader}>
          <span>Logo</span>
        </header>
        <ListingNav steps={steps} currentStep={currentStep} lastVisitedStep={lastVisitedStep} errors={errors} onSubmit={onDraftSave} />
      </aside>
      <header className={styles.header}>
        <button type="button" onClick={() => setIsAsideHidden(!isAsideHidden)} className={styles.burgerButton}>
          <MenuIcon />
        </button>
        {headerTitle}
        <div className={styles.headerButtons}>
          <Button href={routes.BUSINESS_LISTINGS} color="error" variant="outlined">
            Cancel
          </Button>
          <Button onClick={onSaveExit} color="success" variant="outlined">
            {t('business.listing.profile.save.exit')}
          </Button>
        </div>
      </header>
      <main onClick={() => setIsAsideHidden(true)} className={styles.main}>
        <div className={styles.center}>{children}</div>
      </main>
      <footer className={styles.footer}>
        <ListingButtons
          isFirstStep={currentStep && steps[currentStep].isFirst}
          isLastStep={currentStep && steps[currentStep].isLast}
          onSubmit={onDraftSave}
        />
      </footer>
    </div>
  );
};

export default LayoutListingWizard;
