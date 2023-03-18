import PropTypes from 'prop-types';
import styled from 'styled-components';

const BorderSpacerSC = styled.div`
  height: 30px;
  width: 1px;
  align-self: center;
  background-color: #DDDDDD;
  display: ${(props) => props.hideOnMobile ? 'none' : 'block'};
  ${({ theme }) => theme.breakpoints.desktop`
      display: block;
  `}
`;

const BorderSpacer = ({ hideOnMobile = false, className }) => (
  <BorderSpacerSC
    hideOnMobile={hideOnMobile}
    className={className}
  />
);
BorderSpacer.propTypes = {
  hideOnMobile: PropTypes.bool,
  className: PropTypes.string
};
export default BorderSpacer;
