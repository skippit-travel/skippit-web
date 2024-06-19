import styled from 'styled-components';
import { Form } from 'formik';

const AuthForm = styled(Form)`
  width: 100%;
  margin: ${({ theme }) => theme.space.medium} 0 auto;
  text-align: center;
`;

const AuthFormActions = styled.div`
  a {
    display: inline-block;
    text-decoration: none;
    margin: ${({ theme }) => theme.space.small} 0 0;
  }
  a:hover {
    text-decoration: underline;
  }
`;
const AuthFormActionsLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export { AuthForm, AuthFormActions, AuthFormActionsLinks };
