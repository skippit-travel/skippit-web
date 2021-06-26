import Image from 'next/image';
import styled from 'styled-components';

export const SocialButtonSC = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.space.xxsmall};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.small};
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.23);
  &:hover {
    border: 1px solid rgba(0, 0, 0, 0.87);
  }
`;

export const SocialIconSC = styled(Image)`
  width: 25px;
  height: 25px;
`;

export const SocialTextSC = styled.div`
  flex: 1;
  text-align: center;
  font-size: ${({ theme }) => theme.font.size.medium};
  font-weight: 500;
`;
