import React, { Component } from 'react';
import qs from 'query-string';
import { Formik, Form, Field, FastField } from 'formik';
import { connect } from 'react-redux';
import { fetchCommonsBusinessAccountTypes } from 'actions/commons';
import { DatePickerField, InputField, SelectField } from 'components/fields';

const initialValues = {
	types: [],
	date: ''
};

class MiniSearchBusinessAccounts extends Component {

	componentDidMount() {
		this.props.fetchCommonsBusinessAccountTypes();
	}

	onSubmit(values) {
		this.props.history.push(`/search?${qs.stringify(values)}`)
	}

	render() {
		const { businessAccountTypes } = this.props;
		return (
			<Formik
				initialValues={initialValues}
				onSubmit={this.onSubmit.bind(this)}
				// validate={validate}
			>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<Form className="mini-search" >
							{
								businessAccountTypes &&
								<Field
									name="types"
									label="Type"
									options={businessAccountTypes}
									labelProp="descr"
									valueProp="code"
									multiple={true}
									component={SelectField} />
							}

							<button type="submit">Search</button>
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