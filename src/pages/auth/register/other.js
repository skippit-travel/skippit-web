import { Backend, ajaxService } from 'actions';
import OtherDescription from 'components/auth/register/other/OtherDescription';
import OtherForm from 'components/auth/register/other/OtherForm';
import styled from 'styled-components';

const ContainerSC = styled.div`
  min-height: 100vh;
  padding: ${props => props.theme.space.xlarge};
  ${(props) => props.theme.breakpoints.desktop`
    display: flex;
    align-items: center;
  `}
`;
const OtherDescriptionSC = styled(OtherDescription)`
  flex-basis: 0;
  flex-grow: 1;
`;
const OtherFormSC = styled(OtherForm)`
  flex-basis: 0;
  flex-grow: 1;
`

const RegisterOther = () => {

  function onSubmit(values) {
    ajaxService.post(Backend.INTERESTED, values)
  }

  return (
    <ContainerSC>
      <OtherDescriptionSC />
      <OtherFormSC onSubmit={onSubmit} />
    </ContainerSC>
  );
};

export default RegisterOther;
