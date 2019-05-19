import React, { useState, useEffect, useCallback } from 'react';
import qs from 'query-string';
import { ajaxService, Backend } from 'actions';
import DataGrid from 'components/general/DataGrid';
import MiniSearchBusinessAccounts from 'components/public/search/MiniSearchBusinessAccounts';
import BusinessAccountThumbnail from 'components/public/profile/BusinessAccountThumbnail';

const SearchBusinessAccounts = ({ history, location }) => {
	const [search, setSearch] = useState([]);
	const [totalItems, setTotalItems] = useState(undefined);
	const loadPage = useCallback(async (page) => {
		const filters = qs.parse(location.search);
		const res = await ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, {...filters, page: page || ''});
		setSearch(res.content);
		setTotalItems(res.totalElements);
	}, [location.search]);

	useEffect(() => {
		loadPage()
	}, [location.search, loadPage]);

	return (
		<>
			<MiniSearchBusinessAccounts history={history} />
			<DataGrid
				data={search}
				totalItems={totalItems}
				loadPage={loadPage}
				render={item => <BusinessAccountThumbnail account={item} location={location}/>}/>
		</>
	);
};

export default SearchBusinessAccounts;