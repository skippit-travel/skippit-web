import styled from 'styled-components';

export const SectionTitle = styled.span`
  margin-top: ${props => props.theme.space.medium};
  color: ${props => props.theme.palette.primary.dark};
  font-size: ${props => props.theme.font.size.medium};
  font-weight: 600;
`;

export const SectionParagraph = styled.span`
  margin-top: ${props => props.theme.space.xsmall};
  color: ${props => props.theme.palette.primary.main};
  font-size: ${props => props.theme.font.size.medium};
  line-height: 1.5;
`;

export const SectionUl = styled.ul`
  margin-top: ${props => props.theme.space.xsmall};
  margin-left: ${props => props.theme.space.small};
`;

export const SectionLi = styled.li`
  list-style: disc;
  line-height: 1.5;
  color: ${props => props.theme.palette.primary.main};
`;