import PropTypes from "prop-types";
import React, { PureComponent } from 'react';
import Pagination from 'components/general/pagination';

import "scss/general/data-grid.scss";

class DataGrid extends PureComponent {

	render() {
		const { data, totalItems, pageLimit, pageNeighbours, loadPage } = this.props;
		return (
			<div>
				<section className="data-grid">
				{
					data &&
					data.map((item,index) =>
						<div key={index} className="data-grid__item">
							{this.props.render(item)}
						</div>
					)
				}
				</section>
				<div>
					{
						!!totalItems &&
						<Pagination
							totalRecords={totalItems}
							pageLimit={pageLimit || 6}
							pageNeighbours={pageNeighbours || 1}
							onPageChanged={data => loadPage(data.currentPage - 1)}/>
					}
				</div>
			</div>
		);
	}
}

DataGrid.propTypes = {
	render: PropTypes.func.isRequired,
	loadPage: PropTypes.func.isRequired,
	totalItems: PropTypes.number,
	pageLimit: PropTypes.number,
	pageNeighbours: PropTypes.number
};

export default DataGrid;