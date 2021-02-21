import PropTypes from "prop-types";
import styled from 'styled-components';
import React from 'react';
import DataGridPagination from 'components/general/Pagination';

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
			data &&
			data.map((item,index) =>
				<DataGridItem key={index}>
					{render(item)}
				</DataGridItem>
			)
		}
		</DataGridSection>
		<div>
			{
				!!totalItems &&
				<DataGridPagination
					totalRecords={totalItems}
					pageLimit={pageLimit || 6}
					pageNeighbours={pageNeighbours || 1}
					onPageChanged={data => loadPage(data.currentPage - 1)}/>
			}
		</div>
	</div>
);

DataGrid.propTypes = {
	render: PropTypes.func.isRequired,
	loadPage: PropTypes.func.isRequired,
	totalItems: PropTypes.number,
	pageLimit: PropTypes.number,
	pageNeighbours: PropTypes.number
};

export default DataGrid;