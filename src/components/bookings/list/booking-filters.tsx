type Props = {
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
};

const BookingFilters = ({ options, selected, onSelect }: Props) => (
  <div className="grid grid-cols-2 border-b border-line text-sm sm:flex sm:gap-8 sm:text-base">
    {options.map(({ value, label }) => (
      <button
        key={value}
        type="button"
        aria-pressed={selected === value}
        onClick={() => onSelect(value)}
        className="cursor-pointer border-b-2 border-transparent py-2.5 font-bold text-muted hover:text-ink aria-pressed:border-primary aria-pressed:text-ink"
      >
        {label}
      </button>
    ))}
  </div>
);

export default BookingFilters;
