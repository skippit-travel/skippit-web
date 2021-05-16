import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import styled from 'styled-components';
import { default as TextFieldMUI } from '@material-ui/core/TextField';

const TextFieldSC = styled(TextFieldMUI)`
  .MuiOutlinedInput-notchedOutline {
    border: ${props => props.noborder === 'true' && '0'}
  }
  ${props => console.log(props)}

  .MuiFormLabel-filled {
    display: ${props => !props.InputLabelProps.shrink && 'none'}
  }
`;

const FormikText = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <TextFieldSC
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikText.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  noborder: PropTypes.string,
};

FormikText.defaultProps = {
  noborder: 'false',
};

const TextField = props => (
  <Field component={FormikText} {...props} />
);

export default TextField;
