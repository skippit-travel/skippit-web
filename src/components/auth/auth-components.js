import styled from 'styled-components';
import { Form } from 'formik';

const AuthForm = styled(Form)`
  width: 100%;
  margin: 2em 0 auto;
  padding: 1em;
  text-align: center;
`;

const AuthFormActions = styled.div`
  text-align: left;
  a {
    display: inline-block;
    margin: 1em 0;
  }
`;

export { AuthForm, AuthFormActions };
