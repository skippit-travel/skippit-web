import { Form } from 'formik';
import styled from 'styled-components';

export const ListingFormSC = styled(Form)`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const ListingFormFieldSC = styled.div`
  margin-bottom: ${props => props.theme.space.small};
`;
