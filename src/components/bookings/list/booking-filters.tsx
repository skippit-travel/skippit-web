type Props = {
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
};

const BookingFilters = ({ options, selected, onSelect }: Props) => (
  <div className="flex gap-5 overflow-x-auto border-b border-line sm:gap-8">
    {options.map(({ value, label }) => (
      <button
        key={value}
        type="button"
        aria-pressed={selected === value}
        onClick={() => onSelect(value)}
        className="shrink-0 cursor-pointer border-b-2 border-transparent py-3 font-bold text-muted hover:text-ink aria-pressed:border-primary aria-pressed:text-ink"
      >
        {label}
      </button>
    ))}
  </div>
);

export default BookingFilters;
