import React, { Component } from 'react';
import { connect } from 'react-redux';
import { fetchBusinessAccountAvailabilities } from 'actions/business/availability-actions';
import { createOrder } from 'actions/order/order-actions';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import SelectDayRange from 'components/general/date/select-day-range';

class BookBusinessAccountPage extends Component {

	state = {
		availabilities: []
	};

	componentDidMount() {
		const { id } = this.props.match.params;
		this.props.fetchBusinessAccountAvailabilities(id, res => {
			this.setState({ availabilities: res.data.flatMap(a => a.items.map(i => new Date(i.date))) });
		});
		this.initialValues = {
			account: { id },
			from: null,
			to: null
		}
	}

	onSubmit = values => {
		console.log(values);
		this.props.createOrder({order:values});
	};

	render() {
		const { availabilities } = this.state;
		return (
			<div>
				{
					availabilities && availabilities.length > 0 &&
					<Formik
						initialValues={this.initialValues}
						validate={validate}
						onSubmit={this.onSubmit}
						enableReinitialize={true}
						render={
							({ handleSubmit, handleChange, handleBlur, setFieldValue, values, errors, touched }) => (
								<Form className="book">
									<SelectDayRange
										availableDays={availabilities}
										onDayChange={period => {
											setFieldValue("from", period.from);
											setFieldValue("to", period.to);
										}}/>
									{errors && errors.period && <span>{errors.period}</span>}
									<Button type="submit">Book</Button>
								</Form>
							)
						}/>
				}
			</div>
		);
	}
}

function validate(values) {
	const errors = {};
	if ( !values.from || !values.to ) errors.period = "Please select period";
	return errors;
}

export default connect(null, { fetchBusinessAccountAvailabilities, createOrder })(BookBusinessAccountPage);