import PropTypes from 'prop-types';
import React, { Component } from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  display:flex;
  justify-content:flex-end;
  margin: 1rem 0;
`;
const NavUl = styled.ul`
  margin:0;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  display: flex;
  padding-left: 0;
  list-style: none;
  border-radius: .25rem;
`;
const PageLink = styled.button`
  outline:0;
  display: block;
  min-width: 3.5rem;
  padding: 0.75rem 1rem;
  line-height: 1.25;
  position: relative;
  border: 1px solid #ced4da;
  text-align: center;
  font-weight: 900;
  font-size: 1rem;
  margin-left: ${props => props.isFirst ? '0' : '-1px' };
  border-top-left-radius: ${props => props.isFirst ? '.25rem' : '0' };
  border-bottom-left-radius: ${props => props.isFirst ? '.25rem' : '0' };
  border-top-right-radius: ${props => props.isLast ? '.25rem' : '0' };
  border-bottom-right-radius: ${props => props.isLast ? '.25rem' : '0' };
  color: ${props => props.isActive ? '#445565' : '#6b88a4' };
  background-color: ${props => props.isActive ? '#e3e7eb' : '#fff' };
  &:not(:disabled) {
    cursor: pointer;
  }
  &:hover:not(:disabled) {
    background-color: #f4f4f4;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0,0,0,0);
    white-space: nowrap;
    border: 0;
  }
`;

const LEFT_PAGE = "LEFT";
const RIGHT_PAGE = "RIGHT";

const range = (from, to, step = 1) => {
  let i = from;
  const range = [];

  while (i <= to) {
    range.push(i);
    i += step;
  }

  return range;
};

class DataGridPagination extends Component {

  constructor(props) {
    super(props);

    const { totalRecords = null, pageLimit = 30, pageNeighbours = 0, currentPage = 1 } = props;

    const pl = typeof pageLimit === "number" ? pageLimit : 30;
    const tr = typeof totalRecords === "number" ? totalRecords : 0;

    const pn =
      typeof pageNeighbours === "number"
        ? Math.max(0, Math.min(pageNeighbours, 2))
        : 0;

    const totalPages = Math.ceil(tr / pl);

    this.state = {
      pageLimit: pl,
      totalRecords: tr,
      pageNeighbours: pn,
      totalPages,
      currentPage
    };
  }

  shouldComponentUpdate(nextProps, nextState, nextContext) {
    return this.state !== nextState;
  }

  gotoPage(page) {
    const { onPageChanged = f => f } = this.props;
    const { totalPages, pageLimit, totalRecords } = this.state;

    const currentPage = Math.max(0, Math.min(page, totalPages));
    const paginationData = {
      currentPage,
      totalPages: totalPages,
      pageLimit: pageLimit,
      totalRecords: totalRecords
    };

    this.setState({ currentPage }, () => onPageChanged(paginationData));
  };

  handleClick = (page, evt) => {
    evt.preventDefault();
    this.gotoPage(page);
  };

  handleMoveLeft = evt => {
    evt.preventDefault();
    this.gotoPage(this.state.currentPage - this.state.pageNeighbours * 2 - 1);
  };

  handleMoveRight = evt => {
    evt.preventDefault();
    this.gotoPage(this.state.currentPage + this.state.pageNeighbours * 2 + 1);
  };

  fetchPageNumbers = () => {
    const totalPages = this.state.totalPages;
    const currentPage = this.state.currentPage;
    const pageNeighbours = this.state.pageNeighbours;

    const totalNumbers = this.state.pageNeighbours * 2 + 3;
    const totalBlocks = totalNumbers + 2;

    if (totalPages > totalBlocks) {
      let pages = [];

      const leftBound = currentPage - pageNeighbours;
      const rightBound = currentPage + pageNeighbours;
      const beforeLastPage = totalPages - 1;

      const startPage = leftBound > 2 ? leftBound : 2;
      const endPage = rightBound < beforeLastPage ? rightBound : beforeLastPage;

      pages = range(startPage, endPage);

      const pagesCount = pages.length;
      const singleSpillOffset = totalNumbers - pagesCount - 1;

      const leftSpill = startPage > 2;
      const rightSpill = endPage < beforeLastPage;

      const leftSpillPage = LEFT_PAGE;
      const rightSpillPage = RIGHT_PAGE;

      if (leftSpill && !rightSpill) {
        const extraPages = range(startPage - singleSpillOffset, startPage - 1);
        pages = [leftSpillPage, ...extraPages, ...pages];
      } else if (!leftSpill && rightSpill) {
        const extraPages = range(endPage + 1, endPage + singleSpillOffset);
        pages = [...pages, ...extraPages, rightSpillPage];
      } else if (leftSpill && rightSpill) {
        pages = [leftSpillPage, ...pages, rightSpillPage];
      }

      return [1, ...pages, totalPages];
    }

    return range(1, totalPages);
  };

  render() {
    if (!this.state.totalRecords) return null;
    if (this.state.totalPages === 1) return null;

    const { currentPage } = this.state;
    const pages = this.fetchPageNumbers();

    return (
      <Nav aria-label="Pagination">
        <NavUl>
          {pages.map((page, index) => {
            if (page === LEFT_PAGE)
              return (
                <li key={index}>
                  <PageLink
                    aria-label="Previous"
                    onClick={this.handleMoveLeft}
                  >
                    <span aria-hidden="true">&laquo;</span>
                    <span className="sr-only">Previous</span>
                  </PageLink>
                </li>
              );

            if (page === RIGHT_PAGE)
              return (
                <li key={index}>
                  <PageLink
                    aria-label="Next"
                    onClick={this.handleMoveRight}
                  >
                    <span aria-hidden="true">&raquo;</span>
                    <span className="sr-only">Next</span>
                  </PageLink>
                </li>
              );

            return (
              <li key={index}>
                <PageLink
                  isFirst={index === 0}
                  isLast={index === pages.length - 1 }
                  isActive={currentPage === page}
                  disabled={currentPage === page}
                  onClick={e => this.handleClick(page, e)}
                >
                  {page}
                </PageLink>
              </li>
            );
          })}
        </NavUl>
      </Nav>
    );
  }
}

DataGridPagination.propTypes = {
  totalRecords: PropTypes.number.isRequired,
  pageLimit: PropTypes.number,
  pageNeighbours: PropTypes.number,
  onPageChanged: PropTypes.func,
};

export default DataGridPagination;
