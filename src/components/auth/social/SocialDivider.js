import styled from 'styled-components';

const DividerSC = styled.div`
  text-align: center;
  margin: ${({ theme }) => theme.space.small} 0;
  overflow: hidden;
`;
const DividerOrSC = styled.span`
  width: 50px;
  display: inline-flex;
  justify-content: center;
  position: relative;
  background: white;
  &:before {
    content: "";
    position: absolute;
    border-bottom: 1px solid rgb(228, 228, 228);
    top: 50%;
    right: 100%;
    width: 5000px;
  }
  &:after {
    content: "";
    position: absolute;
    border-bottom: 1px solid rgb(228, 228, 228);
    top: 50%;
    left: 100%;
    width: 5000px;
  }
`;

const SocialDivider = () => (
  <DividerSC>
    <DividerOrSC>
      or
    </DividerOrSC>
  </DividerSC>
);

export default SocialDivider;
