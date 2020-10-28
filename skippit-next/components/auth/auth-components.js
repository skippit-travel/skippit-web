import styled from 'styled-components';

const AuthForm = styled.form`
  width: 500px;
  margin: 0 auto;
  padding: 3rem;
  text-align: center;
  border: 1px solid #a0a0a0;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.15);
`;
const AuthFormTitle = styled.h2`
  margin: 0;
  color: #DBDEE2;
`;
const AuthFormActions = styled.div`
  margin-top: 1vw;
  text-align: right;
`;

export { AuthForm, AuthFormTitle, AuthFormActions };
