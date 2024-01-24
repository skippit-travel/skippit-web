import PropTypes from 'prop-types';
import styled from 'styled-components';

const MasonrySC = styled.div`
  height: 100%;
  display: flex;
  gap: ${({ $gap }) => `${$gap}px`};
`;
const MasonryColumnSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => `${$gap}px`};
  flex: 1;
  margin-left: ${({ marginLeft }) => `${marginLeft}px`};
`;
const MasonryItemSC = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  ${({ $forceHeight }) => $forceHeight && `
    min-height: 0;
    flex-grow: 1;
  `}
`;

const Masonry = ({ columns, gap, forceHeight, children }) => {
  const columnWrapper = {};
  const result = [];

  // create columns
  for (let i = 0; i < columns; i += 1) {
    columnWrapper[`column${i}`] = [];
  }

  // divide children into columns
  for (let i = 0; i < children.length; i += 1) {
    const columnIndex = i % columns;
    columnWrapper[`column${columnIndex}`].push((
      <MasonryItemSC key={i} $forceHeight={forceHeight}>
        {children[i]}
      </MasonryItemSC>
    ));
  }

  // wrap children in each column with a div
  for (let i = 0; i < columns; i += 1) {
    result.push((
      <MasonryColumnSC key={i} $gap={gap}>
        {columnWrapper[`column${i}`]}
      </MasonryColumnSC>
    ));
  }

  return (
    <MasonrySC $gap={gap}>
      {result}
    </MasonrySC>
  );
};

Masonry.propTypes = {
  columns: PropTypes.number,
  gap: PropTypes.number,
  forceHeight: PropTypes.bool,
  children: PropTypes.arrayOf(PropTypes.element).isRequired,
};

Masonry.defaultProps = {
  columns: 3,
  gap: 5,
  forceHeight: false,
};

export default Masonry;
