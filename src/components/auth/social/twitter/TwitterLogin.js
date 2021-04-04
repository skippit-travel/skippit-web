import PropTypes from 'prop-types';
import TwitterIcon from '@material-ui/icons/Twitter';
import styled from 'styled-components';

const TwitterButtonSC = styled.button`
  font-size: 0;
`;
const TwitterIconSC = styled(TwitterIcon)`
  width: 40px;
  height: 40px;
  cursor: pointer;
`;

const TwitterLogin = ({ onClick }) => (
  <TwitterButtonSC onClick={onClick}>
    <TwitterIconSC />
    Twitter Login
  </TwitterButtonSC>
);

TwitterLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default TwitterLogin;
