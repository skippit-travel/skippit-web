import useI18n from 'i18n/useI18n';
import CrewStep from 'utils/vars/product/crew/CrewStep';
import type { NestedRecord } from 'utils/object-utils';
import type { ListingSteps } from 'utils/helpers/listing/listing-types';
import type { DraftSaveOptions } from 'components/layout/listing/useListing';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PriorityHighRoundedIcon from '@mui/icons-material/PriorityHighRounded';
import styles from 'components/layout/listing/ListingNav.module.scss';

type Props = {
  steps: ListingSteps;
  currentStep?: CrewStep;
  lastVisitedStep: CrewStep;
  errors?: NestedRecord;
  onSubmit: (options: DraftSaveOptions) => void;
  className?: string;
};

const ListingNav = ({ steps, currentStep, lastVisitedStep, errors, onSubmit, className = '' }: Props) => {
  const { t } = useI18n();
  const lastVisitedOrder = steps[lastVisitedStep]?.order ?? 0;
  return (
    <nav className={className}>
      {(Object.keys(steps) as CrewStep[]).map((stepKey, index) => (
        <button
          type="button"
          key={steps[stepKey].label}
          onClick={() => onSubmit({ redirectStep: stepKey })}
          className={`${styles.navItem} ${stepKey === currentStep ? styles.active : ''}`}
        >
          {t(steps[stepKey].label)}
          {errors?.[stepKey] && lastVisitedOrder >= index + 1 && <PriorityHighRoundedIcon className={styles.errorIcon} />}
          {!errors?.[stepKey] && lastVisitedOrder >= index + 1 && <CheckRoundedIcon className={styles.checkIcon} />}
        </button>
      ))}
    </nav>
  );
};


export default ListingNav;
