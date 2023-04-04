import PropTypes from 'prop-types';
import styled from 'styled-components';

const AsideSC = styled.aside`
  ${({ theme }) => theme.media.laptop`
    width: 370px;
  `}
`;

const ProductAside = ({ className, children }) => (
  <AsideSC className={className}>
    { children }
  </AsideSC>
);

ProductAside.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default ProductAside;