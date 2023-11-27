import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import TextFieldMUI from '@mui/material/TextField';
import styled from 'styled-components';
import useI18n from "../../../i18n/useI18n";

const TextFieldSC = styled(TextFieldMUI)`
  .Mui-error {
    margin-left: 0;
  }
`;

const FormikText = ({ field, form: { touched, errors }, ...props }) => {
  const { t } = useI18n();
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <TextFieldSC
      {...field}
      {...props}
      error={!!error}
      helperText={error ? t(error) : undefined}
      inputProps={{
        variant: "outlined"
      }}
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
