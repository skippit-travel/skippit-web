import styled from 'styled-components';

export const NoResultsSC = styled.div`
  flex: 1;
  height: 80%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
export const NoResultTextSC = styled.span`
  color: #c3c3c3;
  text-align: center;
  line-height: 1.5;
  font-size: ${({ theme }) => theme.font.size.xxlarge};
  //text-shadow: 1px 1px 5px #ddd;
`;
export const ResultsSC = styled.div`
  ${({ theme }) => theme.media.laptop`
    flex: 1;
  `};
`;
export const GridContainerSC = styled.section`
  width: 100%;
  display: grid;
  grid-gap: ${props => props.theme.space.medium};
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
`;
export const PaginationSC = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.space.medium};
`;