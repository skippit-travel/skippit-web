import React, { Component } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import qs from 'query-string';
import { Formik, Form, Field, FastField } from 'formik';
import { connect } from 'react-redux';
import { fetchCommonsBusinessAccountTypes } from 'actions/commons';
import { SelectOutlinedField, DatePickerOutlinedField } from 'components/fields';
import { SearchButton } from 'components/general/button';

import "scss/public/search/mini-search-business-accounts.scss";

class MiniSearchBusinessAccounts extends Component {

	componentDidMount() {
		this.props.fetchCommonsBusinessAccountTypes();
	}

	onSubmit(values) {
		const valuesNormalized = cloneDeep(values);
		if ( valuesNormalized.date ) {
			valuesNormalized.date = new Date(values.date).toISOString();
		}
		this.props.history.push(`/search?${qs.stringify(valuesNormalized)}`)
	}

	getFilters() {
		const filtersTemp = qs.parse(this.props.history.location.search);
		const types = filtersTemp.types instanceof Array ? filtersTemp.types : (filtersTemp.types && [filtersTemp.types]) || [];
		const date = filtersTemp.date || null;
		return { types, date }
	}

	render() {
		const { businessAccountTypes } = this.props;
		return (
			<Formik
				initialValues={this.getFilters()}
				onSubmit={this.onSubmit.bind(this)}
				// validate={validate}
			>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<Form className="mini-search" >
							<div className="mini-search__item">
								<FastField name="date" label="Date" placeholder="date" autoOk clearable component={DatePickerOutlinedField} />
							</div>
							<div className="mini-search__item">
							{
								businessAccountTypes && businessAccountTypes.length > 0 &&
								<Field
									name="types"
									label="Type"
									options={businessAccountTypes}
									labelProp="descr"
									valueProp="code"
									multiple={true}
									component={SelectOutlinedField} />
							}
							</div>
							<SearchButton type="submit">Search</SearchButton>
						</Form>
					)
				}
			</Formik>
		);
	}
}

function mapStateToProps({ businessAccountTypes }) {
	return { businessAccountTypes };
}

export default connect(mapStateToProps, { fetchCommonsBusinessAccountTypes })(MiniSearchBusinessAccounts);