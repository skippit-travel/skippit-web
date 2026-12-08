import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { ListingStepShape } from 'components/layout/listing/layout-listing-shapes';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PriorityHighRoundedIcon from '@mui/icons-material/PriorityHighRounded';
import styles from 'components/layout/listing/ListingNav.module.scss';

const ListingNav = ({ steps, currentStep, lastVisitedStep, errors, onSubmit, className = '' }) => {
  const { t } = useI18n();
  return (
    <nav className={className}>
      {Object.keys(steps).map((stepKey, index) => (
        <button
          type="button"
          key={steps[stepKey].label}
          onClick={() => onSubmit({ redirectStep: stepKey })}
          className={`${styles.navItem} ${stepKey === currentStep ? styles.active : ''}`}
        >
          {t(steps[stepKey].label)}
          {errors?.[stepKey] && steps[lastVisitedStep]?.order >= index + 1 && <PriorityHighRoundedIcon className={styles.errorIcon} />}
          {!errors?.[stepKey] && steps[lastVisitedStep]?.order >= index + 1 && <CheckRoundedIcon className={styles.checkIcon} />}
        </button>
      ))}
    </nav>
  );
};

ListingNav.propTypes = {
  steps: PropTypes.objectOf(ListingStepShape).isRequired,
  currentStep: PropTypes.string,
  lastVisitedStep: PropTypes.string.isRequired,
  errors: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ListingNav;
