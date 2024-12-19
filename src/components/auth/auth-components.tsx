import { Form } from 'formik';
import { ReactElement } from 'react';
import { CheckboxProps } from '@mui/material';
import Alert from 'components/general/alert/Alert';
import { TextFieldProps } from '@mui/material/TextField/TextField';
import CheckboxField from 'components/general/fields/CheckboxField';
import { TextField, PasswordField } from 'components/general/fields';
import styles from 'components/auth/auth-components.module.css';

type AuthFormCheckboxProps = CheckboxProps & {
  label: ReactElement<any, any>;
}

export const AuthForm = (props: any) => <Form {...props} className={`${styles.form} ${props.className ?? ''}`} />
export const AuthFormTextField = (props: TextFieldProps) => <TextField {...props} className={styles.textField} />
export const AuthFormPassword = (props: TextFieldProps) => <PasswordField {...props} className={styles.password} />
export const AuthFormCheckbox = (props: AuthFormCheckboxProps) => <CheckboxField {...props} className={styles.checkbox}/>
export const AuthFormActions = (props: any) => <div {...props} className={`${styles.actions} ${props.className ?? ''}`} />
export const AuthFormActionsLinks = (props: any) => <div {...props} className={`${styles.links} ${props.className ?? ''}`} />
export const AuthFormErrors = ({ errors }: { errors?: string[] }) => (
  <>
    {
      errors?.length && (
        <div className={styles.errors}>
          {
            errors.map(error => (<Alert key={error} severity="error">{error}</Alert>))
          }
        </div>
      )
    }
  </>
);