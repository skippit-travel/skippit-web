import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';

const RadioGroupInput = ({ value, onChange }) => (
	<FormControl component="fieldset">
		<FormLabel component="legend">Gender</FormLabel>
		<RadioGroup name="category" value={value} onChange={onChange}>
			<FormControlLabel value="category1" control={<Radio />} label="Category 1" />
			<FormControlLabel value="category2" control={<Radio />} label="Category 2" />
		</RadioGroup>
	</FormControl>
);

export default RadioGroupInput;