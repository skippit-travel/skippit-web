import { useState } from 'react';
import { MapPin, Plus, X } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { placeHint } from 'utils/helpers/location-helpers';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import PlacePicker from 'components/general/places/place-picker';
import { iconButtonClass, smallButtonClass } from 'components/general/button/button-class';

type Props = {
  value: PlaceDef[];
  onChange: (places: PlaceDef[]) => void;
  addLabel: string;
  error?: string;
};

const PlacesInput = ({ value, onChange, addLabel, error }: Props) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const onAdd = (place: PlaceDef | null) => {
    if (place && !value.some(item => item.ref === place.ref)) onChange([...value, place]);
  };

  return (
    <div className="flex flex-col gap-3 font-sans">
      {value.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {value.map(place => (
            <li key={place.ref} className="flex items-center gap-3 rounded-control border border-line px-3 py-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] text-ink">{place.name}</span>
                {place.ancestors.length > 0 && <span className="block truncate text-sm text-muted">{placeHint(place)}</span>}
              </span>
              <button
                type="button"
                onClick={() => onChange(value.filter(item => item.ref !== place.ref))}
                aria-label={t('places.remove', { name: place.name })}
                className={`${iconButtonClass} text-muted hover:bg-tint hover:text-ink`}
              >
                <X className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <PlacePicker onChange={onAdd} setup open={open} onOpenChange={setOpen}>
        <button type="button" className={`${smallButtonClass} inline-flex items-center gap-1.5 self-start`}>
          <Plus className="size-4" aria-hidden />
          {addLabel}
        </button>
      </PlacePicker>
      {error && <p role="alert" className="m-0 text-sm text-danger">{error}</p>}
    </div>
  );
};

export default PlacesInput;
