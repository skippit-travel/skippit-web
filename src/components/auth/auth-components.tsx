import { Form } from 'formik';
import { ComponentProps, ReactElement } from 'react';
import Alert from '@mui/material/Alert';
import CheckboxField from 'components/general/fields/checkbox-field';
import TextField from 'components/general/fields/text-field';
import styles from 'components/auth/auth-components.module.scss';

type AuthFormCheckboxProps = ComponentProps<typeof CheckboxField> & {
  label: ReactElement;
};
type AuthFormTextFieldProps = ComponentProps<typeof TextField>;
type DivProps = ComponentProps<'div'>;

export const AuthForm = (props: ComponentProps<typeof Form>) => <Form {...props} className={`${styles.form} ${props.className ?? ''}`} />
export const AuthFormTextField = (props: AuthFormTextFieldProps) => <TextField {...props} className={styles.textField} />
export const AuthFormPassword = (props: AuthFormTextFieldProps) => <TextField type="password" {...props} className={styles.password} />
export const AuthFormCheckbox = (props: AuthFormCheckboxProps) => <CheckboxField {...props} className={styles.checkbox}/>
export const AuthFormActions = (props: DivProps) => <div {...props} className={`${styles.actions} ${props.className ?? ''}`} />
export const AuthFormActionsLinks = (props: DivProps) => <div {...props} className={`${styles.links} ${props.className ?? ''}`} />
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