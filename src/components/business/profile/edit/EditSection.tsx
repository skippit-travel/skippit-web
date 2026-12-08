import EditIcon from '@mui/icons-material/Edit';
import { MouseEventHandler, ReactNode } from 'react';
import useOpenState from 'hooks/general/useOpenState';
import Button from 'components/general/button/Button';
import WarningIcon from '@mui/icons-material/ErrorOutline';
import Typography from 'components/general/typography/Typography';
import styles from 'components/business/profile/edit/EditSection.module.scss';

type Props = {
  title: string;
  editing: boolean;
  tip?: string;
  disableEditing?: boolean;
  onEdit?: MouseEventHandler<HTMLButtonElement>;
  onDone?: MouseEventHandler<HTMLButtonElement>;
  onCancel?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
};

const EditSection = ({ title, editing = false, onEdit, onDone, onCancel, children, disableEditing = false, tip }: Props) => {
  const { elementRef, isOpen, setOpen } = useOpenState();
  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <Typography variant="h3" className={styles.title}>{title}</Typography>
        {
          !editing && !disableEditing && (
            <button type="button" onClick={onEdit} className={styles.edit}>
              <EditIcon />
              edit
            </button>
          )
        }
        {
          editing && !disableEditing && (
            <div className={styles.actions}>
              <Button
                color="primary"
                variant="contained"
                onClick={onDone}
              >
                Done
              </Button>
              <Button
                color="secondary"
                variant="contained"
                onClick={onCancel}
              >
                Cancel
              </Button>
            </div>
          )
        }
        {
          tip && (
            <div ref={elementRef} className={styles.tip}>
              <button
                type="button"
                onClick={() => setOpen(state => !state)}
                className={styles.tipButton}
              >
                <WarningIcon className={styles.tipIcon} />
              </button>
              {
                isOpen && <span dangerouslySetInnerHTML={{ __html: tip }} className={styles.tipText} />
              }
            </div>
          )
        }
      </header>
      {children}
    </section>
  );
};

export default EditSection;
