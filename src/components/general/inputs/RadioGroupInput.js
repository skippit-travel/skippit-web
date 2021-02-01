import PropTypes from 'prop-types';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';

const RadioGroupInput = ({ name, label, value, options, onChange, className }) => (
  <FormControl component="fieldset" className={className}>
    <FormLabel component="legend">{label}</FormLabel>
    <RadioGroup name={name} value={value} onChange={onChange}>
      {
        options?.map(option => (
          <FormControlLabel
            key={option.value}
            label={option.label}
            value={option.value}
            control={<Radio />}
            className={value === option.value ? 'checked' : ''}
          />
        ))
      }
    </RadioGroup>
  </FormControl>
);

RadioGroupInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

RadioGroupInput.defaultProps = {
  label: '',
  className: '',
};

export default RadioGroupInput;
