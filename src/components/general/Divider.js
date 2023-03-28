import styled from 'styled-components';

const DividerSC = styled.div`
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;

const Divider = () => (
  <DividerSC />
);

export default Divider;