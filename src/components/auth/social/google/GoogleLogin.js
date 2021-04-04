import PropTypes from 'prop-types';
import styled from 'styled-components';

const google = '/img/google.png';

const GoogleButtonSC = styled.button`
  font-size: 0;
`;
const GoogleIconSC = styled.img`
  width: 40px;
  height: 40px;
  cursor: pointer;
`;

const GoogleLogin = ({ onClick }) => (
  <GoogleButtonSC onClick={onClick}>
    <GoogleIconSC src={google} />
    Google Login
  </GoogleButtonSC>
);

GoogleLogin.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default GoogleLogin;
