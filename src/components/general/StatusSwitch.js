import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Status from 'utils/vars/commons/Status';
import Typography from 'components/general/typography/Typography';
import styles from 'components/general/StatusSwitch.module.scss';

const StatusSwitch = ({ status = Status.DRAFT, onChange, className = '', ...props }) => {
  const { t } = useI18n();
  return (
    <div className={className}>
      {
        status === Status.DRAFT && (
          <div className={styles.draft}>
            <span className={styles.dot}></span>
            <Typography variant="span" className={styles.label}>{t(Status.DRAFT)}</Typography>
          </div>
        )
      }
      {
        status !== Status.DRAFT && (
          <Stack direction="row" spacing={1} alignItems="center">
            {/*<Switch defaultChecked inputProps={{ 'aria-label': 'ant design' }} className={styles.switch} />*/}
            {
              status === Status.ACTIVE && (
                <Typography>{t(Status.ACTIVE)}</Typography>
              )
            }
            {
              status === Status.HIDDEN && (
                <Typography>{t(Status.HIDDEN)}</Typography>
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

StatusSwitch.propTypes = {
  status: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export default StatusSwitch;
