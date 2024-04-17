import PropTypes from 'prop-types';
import styled from 'styled-components';

const ContainerSC = styled.div`
  min-width: 150px;
  max-width: 250px;
  position: absolute;
  right: 0;
  top: calc(100% + 20px);
  background: white;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.15);
  transition: all 0.3s cubic-bezier(0, 0, 0.2, 1);
  opacity: 0;
  transform: translatey(-10px);
  overflow: hidden;
  pointer-events: none;
  ${({ $isOpen }) => $isOpen && `
    pointer-events: all;
    transform: translatey(0);
    opacity: 1;
    overflow: visible;
  `}
  &:after{
    position: absolute;
    bottom: 100%;
    right: 5px;
    content: "";
    height: 10px;
    width: 10px;
    background: white;
    transform: rotate(45deg) translatey(60%);
    box-shadow: -3px -3px 14px rgba(0, 0, 0, 0.15);
    z-index: -1;
  }
`;
const MenuSC = styled.ul`
  padding: ${props => props.theme.space.small};
  position: relative;
  background: white;
`;

const DropDownMenu = ({ isOpen, children, className }) => (
  <ContainerSC $isOpen={isOpen} className={className}>
    <MenuSC>
      {children}
    </MenuSC>
  </ContainerSC>
);

DropDownMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

DropDownMenu.defaultProps = {
  className: '',
};

export default DropDownMenu;
