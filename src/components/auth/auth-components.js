import styled from 'styled-components';
import { Form } from 'formik';

const AuthForm = styled(Form)`
  width: 100%;
  margin: ${({ theme }) => theme.space.medium} 0 auto;
  text-align: center;
`;

const AuthFormActions = styled.div`
  text-align: right;
  a {
    display: inline-block;
    margin: ${({ theme }) => theme.space.small} 0 0;
  }
`;

export { AuthForm, AuthFormActions };
