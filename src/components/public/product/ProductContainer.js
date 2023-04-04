import PropTypes from 'prop-types';
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 100%;
  ${({ theme }) => theme.media.laptop`
    display: flex;
    gap: ${({ theme }) => theme.space.xlarge};
  `}
`;

const ProductContainer = ({ className, children }) => (
  <ContainerSC className={className}>
    { children }
  </ContainerSC>
);

ProductContainer.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default ProductContainer;