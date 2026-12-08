import useI18n from 'i18n/use-i18n';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Status from 'utils/vars/commons/status';
import Typography from '@mui/material/Typography';
import type { SwitchProps } from '@mui/material/Switch';
import styles from 'components/general/status-switch.module.scss';

type Props = Omit<SwitchProps, 'onChange'> & { status?: Status; onChange: (status: Status) => void; className?: string };

const StatusSwitch = ({ status = Status.DRAFT, onChange, className = '', ...props }: Props) => {
  const { t } = useI18n();
  return (
    <div className={className}>
      {
        status === Status.DRAFT && (
          <div className={styles.draft}>
            <span className={styles.dot}></span>
            <Typography component="span" className={styles.label}>{t(`StatusSwitch.${Status.DRAFT}`)}</Typography>
          </div>
        )
      }
      {
        status === Status.PENDING && (
          <div className={styles.draft}>
            <span className={styles.dot}></span>
            <Typography component="span" className={styles.label}>{t(`StatusSwitch.${Status.PENDING}`)}</Typography>
          </div>
        )
      }
      {
        (status === Status.ACTIVE || status === Status.HIDDEN) && (
          <Stack direction="row" spacing={1} alignItems="center">
            {
              status === Status.ACTIVE && (
                <Typography>{t(`StatusSwitch.${Status.ACTIVE}`)}</Typography>
              )
            }
            {
              status === Status.HIDDEN && (
                <Typography>{t(`StatusSwitch.${Status.HIDDEN}`)}</Typography>
              )
            }
            <Switch
              focusVisibleClassName=".Mui-focusVisible"
              disableRipple
              className={styles.switch}
              onChange={() => onChange(status === Status.ACTIVE ? Status.HIDDEN : Status.ACTIVE)}
              checked={status === Status.ACTIVE}
              {...props}
            />
          </Stack>
        )
      }
    </div>
  );
};


export default StatusSwitch;
