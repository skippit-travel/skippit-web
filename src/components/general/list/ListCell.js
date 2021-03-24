import PropTypes from 'prop-types';
import styled from 'styled-components';

const ListCellSC = styled.span`
  flex: 1 1 0;
`;

const ListCell = ({ children }) => (
  <ListCellSC>
    {children}
  </ListCellSC>
);

ListCell.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ListCell;
