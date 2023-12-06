import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { darken } from 'polished';
import { ListingStepShape } from 'components/layout/listing/layout-listing-shapes';
import { CheckRoundedIcon, PriorityHighRoundedIcon } from 'components/general/icons';
import styled from 'styled-components';

const NavItemLinkSC = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: ${props => props.theme.space.xsmall};
  padding-bottom: ${props => props.theme.space.xsmall};
  padding-left: ${props => props.theme.space.external};
  padding-right: ${props => props.theme.space.external};
  text-decoration: none;
  border: none;
  outline: none;
  background: none;
  cursor: pointer;
  font-size: 1em;
  &:hover {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
  }
  &.active {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
    border-right: 4px solid #333;
  }
`;
const CheckIconSC = styled(CheckRoundedIcon)`
    color: ${props => props.theme.palette.secondary.main};
`;
const ErrorIconSC = styled(PriorityHighRoundedIcon)`
  color: ${props => props.theme.palette.error.main};
`;

const ListingNav = ({ steps, currentStep, lastVisitedStep, errors, onSubmit, className = '' }) => {
  const { t } = useI18n();
  return (
    <nav className={className}>
      {
        Object.keys(steps).map((stepKey, index) => (
          <NavItemLinkSC
            type="button"
            key={steps[stepKey].label}
            href={steps[stepKey].href}
            onClick={() => onSubmit({ redirectStep: stepKey })}
            className={stepKey === currentStep ? 'active' : ''}
          >
            {t(steps[stepKey].label)}
            {errors?.[stepKey] && steps[lastVisitedStep]?.order >= index + 1 && <ErrorIconSC />}
            {!errors?.[stepKey] && steps[lastVisitedStep]?.order >= index + 1 && <CheckIconSC />}
          </NavItemLinkSC>
        ))
      }
    </nav>
  );
};

ListingNav.propTypes = {
  steps: PropTypes.objectOf(ListingStepShape).isRequired,
  currentStep: PropTypes.string.isRequired,
  lastVisitedStep: PropTypes.string.isRequired,
  errors: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ListingNav;
