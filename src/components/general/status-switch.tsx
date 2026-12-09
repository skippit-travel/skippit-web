import useI18n from 'i18n/use-i18n';
import Status from 'utils/vars/commons/status';

type Props = { status?: Status; onChange: (status: Status) => void };

const StatusSwitch = ({ status = Status.DRAFT, onChange }: Props) => {
  const { t } = useI18n();
  const label = t(`StatusSwitch.${status}`);
  if (status === Status.DRAFT || status === Status.PENDING) {
    return <span className="rounded-full bg-tint-strong px-2.5 py-0.5 text-xs font-semibold text-ink">{label}</span>;
  }
  if (status !== Status.ACTIVE && status !== Status.HIDDEN) return null;
  const isActive = status === Status.ACTIVE;
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 font-sans text-sm font-medium text-ink">
      <button
        type="button"
        role="switch"
        aria-checked={isActive}
        onClick={() => onChange(isActive ? Status.HIDDEN : Status.ACTIVE)}
        className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive ? 'bg-primary' : 'bg-line'}`}
      >
        <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-raised transition-transform ${isActive ? 'translate-x-5' : ''}`} />
      </button>
      {label}
    </label>
  );
};

export default StatusSwitch;
