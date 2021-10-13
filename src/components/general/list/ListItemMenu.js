import PropTypes from 'prop-types';
import useOpenState from 'hooks/general/useOpenState';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDownMenu from 'components/general/menu/DropDownMenu';
import styled from 'styled-components';

const ContainerSC = styled.div`
  position: relative;
`;
const TriggerSC = styled.button`
  display: inline-block;
  font-size: 0;
  cursor: pointer;
`;
const MenuIconSC = styled(MoreVertIcon)`
`;
const MenuSC = styled(DropDownMenu)`
  top: calc(100% + 5px);
  right: -2px;
  z-index: 99;
`;

const ListItemMenu = ({ children, className }) => {
  const { elementRef, isOpen, setOpen } = useOpenState(false);
  return (
    <ContainerSC ref={elementRef} className={className}>
      <TriggerSC type="button" onClick={() => setOpen(state => !state)}>
        <MenuIconSC />
        Menu
      </TriggerSC>
      <MenuSC isOpen={isOpen}>
        {children}
      </MenuSC>
    </ContainerSC>
  );
};

ListItemMenu.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

ListItemMenu.defaultProps = {
  className: '',
};

export default ListItemMenu;
