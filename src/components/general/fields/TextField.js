import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import TextFieldMUI from '@material-ui/core/TextField';

const FormikText = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <TextFieldMUI
      {...field}
      {...props}
      error={!!error}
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
