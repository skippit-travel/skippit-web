import { useMemo } from 'react';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import styles from 'components/general/Pagination.module.css';

const PageGap = 4;
const ShowDotsGreaterThan = 10;

type Props = {
  currentPage: number;
  pageCount: number;
  onClick: (page: number) => void;
};

const Pagination = ({ currentPage, pageCount, onClick }: Props) => {
  const pageLinks = useMemo(() => {
    const showDots = pageCount > ShowDotsGreaterThan;

    function createPaginationLinks(start: any, end: any) {
      const links = [];
      for (let i = start; i <= end; i++) {
        links.push(
          <li key={i} className={currentPage === i ? 'active' : ''}>
            <button onClick={() => onClick(i)} disabled={currentPage === i} className={styles.pageButton}>
              {(i + 1).toString()}
            </button>
          </li>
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
      links.push(
        <li key="dots-after" className="pagination__item">
          ...
        </li>
      );
      links.push(createPaginationLinks(pageCount - 1, pageCount - 1));
    }

    if (currentPage > PageGap && pageCount - currentPage >= PageGap) {
      links.push(createPaginationLinks(0, 1));
      links.push(
        <li key="dots-before" className="pagination__item">
          ...
        </li>
      );
      links.push(createPaginationLinks(currentPage - 1, currentPage + 1));
      links.push(
        <li key="dots-after" className="pagination__item">
          ...
        </li>
      );
      links.push(createPaginationLinks(pageCount - 2, pageCount - 1));
    }

    if (currentPage > PageGap && pageCount - currentPage < PageGap) {
      links.push(createPaginationLinks(0, 1));
      links.push(
        <li key="dots-before" className="pagination__item">
          ...
        </li>
      );
      links.push(createPaginationLinks(pageCount - PageGap, pageCount));
    }
    return links;
  }, [currentPage, pageCount, onClick]);

  return (
    <div className={styles.container}>
      <button disabled={currentPage === 0} onClick={() => onClick(currentPage - 1)} className={styles.navigateButton}>
        <NavigateBeforeIcon />
      </button>
      <ul className={styles.pages}>{pageLinks}</ul>
      <button disabled={currentPage === pageCount - 1} onClick={() => onClick(currentPage + 1)} className={styles.pageButton}>
        <NavigateNextIcon />
      </button>
    </div>
  );
};

export default Pagination;
