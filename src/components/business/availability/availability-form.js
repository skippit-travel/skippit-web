import 'scss/business/availability-form.scss';
import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { Formik, Form, FieldArray } from 'formik';
import { fetchAvailabilities, postAvailabilities } from 'actions/business/availability-actions';
import Availability from 'components/business/availability/availability';

class AvailabilityForm extends PureComponent {

	state = {
		availabilities: [
			{ price:'', items:[] }
		]
	};

	fetchData = () => this.props.fetchAvailabilities(res => this.setState({availabilities: res.data}));

	componentDidMount() {
		this.fetchData();
	}

	onSubmit(values) {
		this.props.postAvailabilities(values, () => this.fetchData());
	}

	renderAvailabilities = (values, setFieldValue) => ({remove, push}) => (
		<>
			{
				values.availabilities.map((availability, i) => (
					<Availability
						key={i}
						name={`availabilities[${i}]`}
						items={availability.items}
						remove={() => remove(i)}
						setItems={items => setFieldValue(`availabilities[${i}].items`, items)}/>
				))
			}
			<div className="availabilities__actions">
				<button type="button" onClick={() => push({price: '', items: []})}>Add</button>
			</div>
		</>
	);

	render() {
		console.log(this.state.availabilities)
		return (
			<Formik
				initialValues={this.state}
				validate={validate}
				onSubmit={this.onSubmit.bind(this)}
				enableReinitialize={true}
				render={
					({ handleSubmit, handleChange, handleBlur, setFieldValue, values, errors, touched }) => (
						<Form className="availabilities">
							<div className="availabilities__header">
								<h2>Setup your availability</h2>
								<button type="submit">Save</button>
							</div>
							<FieldArray
								name="availabilities"
								render={this.renderAvailabilities(values, setFieldValue)}/>
						</Form>
					)
				}/>
		);
	}
}

function validate(values) {
	let errors = {};
	return errors;
}

export default connect(null, { fetchAvailabilities, postAvailabilities })(AvailabilityForm);