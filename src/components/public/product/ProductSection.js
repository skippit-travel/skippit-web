import PropTypes from 'prop-types';
import styled from 'styled-components';

const ProductSectionSC = styled.div`
  padding: 0 ${props => props.theme.space.xxsmall};
`;
const TitleSC = styled.h3`
  font-weight: 500;
  margin-bottom: ${props => props.theme.space.small};
`;

const ProductSection = ({ title, children, className }) => (
  <ProductSectionSC className={className}>
    { !!title && <TitleSC>{title}</TitleSC> }
    { children }
  </ProductSectionSC>
);

ProductSection.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default ProductSection;
