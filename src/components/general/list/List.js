import PropTypes from 'prop-types';
import styled from 'styled-components';

const ListSC = styled.ul`
`;

const List = ({ children }) => (
  <ListSC>
    {children}
  </ListSC>
);

List.propTypes = {
  children: PropTypes.node.isRequired,
};

export default List;
