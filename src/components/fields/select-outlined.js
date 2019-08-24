import React, { PureComponent } from 'react';
import ReactDOM from 'react-dom';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import OutlinedInput from '@material-ui/core/OutlinedInput';
import FormHelperText from '@material-ui/core/FormHelperText/FormHelperText';

class SelectOutlinedField extends PureComponent {

	state = {
		labelWidth:0
	};

	componentDidMount() {
		this.setState({
			labelWidth: ReactDOM.findDOMNode(this.InputLabelRef).offsetWidth,
		});
	}

	render() {
		const { label, options, labelProp = 'label', valueProp = 'value', field, form: { touched, errors }, ...other } = this.props;
		const { name } = field;
		const hasErrors = touched[name] && !!errors[name];
		return (
			<FormControl error={hasErrors} variant="outlined">
				<InputLabel
					htmlFor={name}
					ref={ref => {
						this.InputLabelRef = ref;
					}}>{label}</InputLabel>
				<Select
					{...field}
					{...other}
					input={
						<OutlinedInput
							labelWidth={this.state.labelWidth}
							name={name}
							id={name}
						/>
					}
					inputProps={{id:name, name}}
					MenuProps={{PaperProps:{style:{maxHeight: 400}}}}
					renderValue={
						other.multiple
							? (
								selected => <div>
									{
										selected.map(value => options.filter(opt => opt[valueProp] === value)[0][labelProp]).join(', ')
									}
								</div>
							)
							: undefined
					}>
					{
						options.map(option => <MenuItem key={option[valueProp]} value={option[valueProp]}>{option[labelProp]}</MenuItem>)
					}
				</Select>
				{ hasErrors && <FormHelperText id="component-error-text" className="Mui-error">{errors[name]}</FormHelperText> }
			</FormControl>
		);
	}
}

export default SelectOutlinedField;