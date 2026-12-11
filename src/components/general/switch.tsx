type Props = { checked: boolean; label: string; onChange: (checked: boolean) => void };

const Switch = ({ checked, label, onChange }: Props) => (
  <label className="inline-flex cursor-pointer items-center gap-2.5 font-sans text-sm font-medium text-ink">
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${checked ? 'bg-primary' : 'bg-line'}`}
    >
      <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-raised transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
    {label}
  </label>
);

export default Switch;
