import PropTypes from 'prop-types';
import styled from 'styled-components';

const SectionSC = styled.section`
  &:not(:first-child) {
    padding-top: ${({ theme }) => theme.space.medium};
  }
  &:not(:last-child) {
    padding-bottom: ${({ theme }) => theme.space.large};
    border-bottom: 1px solid ${props => props.theme.border.color.primary};
  }
`;

const ListingSection = ({ children }) => (
  <SectionSC>
    {children}
  </SectionSC>
);

ListingSection.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ListingSection;
