import PropTypes from 'prop-types';
import React from 'react';
import DataGridPagination from 'components/general/DataGridPagination';
import styled from 'styled-components';

const DataGridSection = styled.section`
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
  grid-gap:1.5rem;
`;

const DataGridItem = styled.div`
  box-shadow:0 2px 7px rgba(0,0,0,.15);
  &:hover {
    tbox-shadow:0 1px 3px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.24);
  }
`;

const DataGrid = ({ data, totalItems, pageLimit, pageNeighbours, loadPage, render }) => (
  <div>
    <DataGridSection>
      {
        data?.map((item, index) => (
          <DataGridItem key={index}>
            {render(item)}
          </DataGridItem>
        ))
      }
    </DataGridSection>
    <div>
      {
        !!totalItems && (
          <DataGridPagination
            totalRecords={totalItems}
            pageLimit={pageLimit}
            pageNeighbours={pageNeighbours}
            onPageChanged={pageData => loadPage(pageData.currentPage - 1)}
          />
        )
      }
    </div>
  </div>
);

DataGrid.propTypes = {
  data: PropTypes.array.isRequired,
  render: PropTypes.func.isRequired,
  loadPage: PropTypes.func.isRequired,
  totalItems: PropTypes.number,
  pageLimit: PropTypes.number,
  pageNeighbours: PropTypes.number,
};

DataGrid.defaultProps = {
  totalItems: 0,
  pageLimit: 6,
  pageNeighbours: 1,
};

export default DataGrid;
