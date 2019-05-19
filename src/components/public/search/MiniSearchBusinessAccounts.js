import styled from 'styled-components';
import React, { Component } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import qs from 'query-string';
import { Formik, Form, FastField } from 'formik';
import { BusinessAccountTypes } from 'utils';
import { SelectOutlinedField, DatePickerOutlinedField } from 'components/fields';
import { SearchButton } from 'components/general/button';

const DaysOptions = [
	{label:1, value:1},
	{label:2, value:2},
	{label:3, value:3},
	{label:4, value:4},
	{label:5, value:5},
	{label:6, value:6},
	{label:7, value:7},
];

const MiniSearch = styled.div`
	margin: 2rem 0;
	display: grid;
	grid-gap: 10px;
	justify-items: stretch;
	
	@media (min-width: 64em) {
		display:grid;
		grid-template-columns: 2fr 2fr 3fr 100px;
		grid-gap: 10px;
	}
`;
const MiniSearchButton = styled(SearchButton)`
	height:56px;
`;

class MiniSearchBusinessAccounts extends Component {

	onSubmit(values) {
		const valuesNormalized = cloneDeep(values);
		if ( valuesNormalized.date ) {
			valuesNormalized.date = new Date(values.date).toISOString();
		}
		this.props.history.push(`/search?${qs.stringify(valuesNormalized)}`)
	}

	getFilters() {
		const filtersTemp = qs.parse(this.props.history.location.search);
		const date = filtersTemp.date || null;
		const days = filtersTemp.days || '';
		const types = filtersTemp.types instanceof Array ? filtersTemp.types : (filtersTemp.types && [filtersTemp.types]) || [];
		return { date, days, types}
	}

	render() {
		return (
			<Formik
				initialValues={this.getFilters()}
				onSubmit={this.onSubmit.bind(this)}
				validate={validate}
			>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<Form>
							<MiniSearch>
								<FastField
									name="date"
									label="Select the first day!"
									placeholder="date"
									autoOk clearable
									component={DatePickerOutlinedField} />
								<FastField
									name="days"
									label="How many days?"
									options={DaysOptions}
									component={SelectOutlinedField} />
								<FastField
									name="types"
									label="What do you want to book?"
									options={BusinessAccountTypes}
									labelProp="descr"
									valueProp="code"
									multiple={true}
									component={SelectOutlinedField} />
								<MiniSearchButton type="submit">Search</MiniSearchButton>
							</MiniSearch>
						</Form>
					)
				}
			</Formik>
		);
	}
}

function validate(values) {
	const errors = {};
	if ( !values.date ) {
		errors.date = 'mini.search.error.date';
	}
	if ( !values.days ) {
		errors.days = 'mini.search.error.days';
	}
	if ( !values.types || values.types.length < 1 ) {
		errors.types = 'mini.search.error.types';
	}
	return errors;
}

export default MiniSearchBusinessAccounts;