import useI18n from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';
import Switch from 'components/general/switch';

type Props = { status?: Status; onChange: (status: Status) => void };

const StatusSwitch = ({ status = Status.DRAFT, onChange }: Props) => {
  const { t } = useI18n();
  const label = t(`StatusSwitch.${status}`);
  if (status === Status.DRAFT || status === Status.PENDING) {
    return <span className="rounded-full bg-tint-strong px-2.5 py-0.5 text-xs font-semibold text-ink">{label}</span>;
  }
  if (status === Status.REJECTED) {
    return <span className="rounded-full bg-danger-tint px-2.5 py-0.5 text-xs font-semibold text-danger">{label}</span>;
  }
  if (status !== Status.ACTIVE && status !== Status.HIDDEN) return null;
  return <Switch checked={status === Status.ACTIVE} label={label} onChange={checked => onChange(checked ? Status.ACTIVE : Status.HIDDEN)} />;
};

export default StatusSwitch;
