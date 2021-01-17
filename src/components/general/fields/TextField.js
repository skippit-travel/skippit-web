import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import { SkippitText } from 'components/general/inputs';

const FormikText = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  console.log(props.multiline);
  return (
    <SkippitText
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikText.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const TextField = props => (
  <Field component={FormikText} {...props} />
);

export default TextField;
