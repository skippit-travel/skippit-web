import PropTypes from 'prop-types';
import styled from 'styled-components';

const MainSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.medium};
  ${({ theme }) => theme.media.laptop`
    flex: 1;
  `}
`;

const ProductMain = ({ className, children }) => (
  <MainSC className={className}>
    { children }
  </MainSC>
);

ProductMain.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default ProductMain;
