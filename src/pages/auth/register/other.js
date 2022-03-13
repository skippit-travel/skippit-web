import { Backend, ajaxService } from 'actions';
import OtherDescription from 'components/auth/register/other/OtherDescription';
import OtherForm from 'components/auth/register/other/OtherForm';
import styled from 'styled-components';

const ContainerSC = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column-reverse;
  ${(props) => props.theme.breakpoints.desktop`
    display: flex;
    align-items: center;
    flex-direction: row;
  `}
`;
const OtherDescriptionSC = styled(OtherDescription)`
  background-image:url("/img/landing_bg.webp");
  background-position: center center;
  background-size: cover;
  height: 100vh;
  display: flex;
  flex: 1;
  justify-content: center;
  flex-direction: column;
`;
const OtherFormSC = styled(OtherForm)`
  flex: 1;
`;

const RegisterOther = () => {

  function onSubmit(values) {
    ajaxService.post(Backend.NEWSLETTER, values)
  }

  return (
    <ContainerSC>
      <OtherDescriptionSC />
      <OtherFormSC onSubmit={onSubmit} />
    </ContainerSC>
  );
};

export default RegisterOther;
