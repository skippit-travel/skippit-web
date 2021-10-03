import PropTypes from 'prop-types';
import { useMemo } from 'react';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore'
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import styled from 'styled-components';

const PaginationSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const NavigateButtonSC = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  outline: 0;
`;
const PagesSC = styled.ul`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const PageItemSC = styled.li`

`;
const PageButtonSC = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  outline: 0;
`;

const PageGap = 4;
const ShowDotsGreaterThan = 10;

const Pagination = ({ currentPage, pageCount, onClick }) => {
  const pageLinks = useMemo(() => {
    const showDots = pageCount > ShowDotsGreaterThan;

    function createPaginationLinks(start, end) {
      const links = [];
      for (let i = start; i <= end; i++) {
        links.push(
          <PageItemSC key={i} className={currentPage === i ? 'active' : ''}>
            <PageButtonSC
              onClick={() => onClick(i)}
              disabled={currentPage === i}
            >
              {(i + 1).toString()}
            </PageButtonSC>
          </PageItemSC>
        );
      }
      return links;
    }

    if (!showDots) {
      return createPaginationLinks(0, pageCount - 1);
    }

    const links = [];
    if (currentPage <= PageGap) {
      links.push(createPaginationLinks(0, 4));
      links.push(<li key="dots-after" className="pagination__item">...</li>);
      links.push(createPaginationLinks(pageCount - 1, pageCount - 1));
    }

    if (currentPage > PageGap && pageCount - currentPage >= PageGap) {
      links.push(createPaginationLinks(0, 1));
      links.push(<li key="dots-before" className="pagination__item">...</li>);
      links.push(createPaginationLinks(currentPage - 1, currentPage + 1));
      links.push(<li key="dots-after" className="pagination__item">...</li>);
      links.push(createPaginationLinks(pageCount - 2, pageCount - 1));
    }

    if (currentPage > PageGap && pageCount - currentPage < PageGap) {
      links.push(createPaginationLinks(0, 1));
      links.push(<li key="dots-before" className="pagination__item">...</li>);
      links.push(createPaginationLinks(pageCount - PageGap, pageCount));
    }
    return links;
  }, [currentPage, pageCount, onClick]);

  return (
    <PaginationSC>
      <NavigateButtonSC
        disabled={currentPage === 0}
        onClick={() => onClick(currentPage - 1)}
      >
        <NavigateBeforeIcon />
      </NavigateButtonSC>
      <PagesSC>
        {pageLinks}
      </PagesSC>
      <NavigateButtonSC
        disabled={currentPage === pageCount - 1}
        onClick={() => onClick(currentPage + 1)}
      >
        <NavigateNextIcon />
      </NavigateButtonSC>
    </PaginationSC>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  pageCount: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default Pagination;
