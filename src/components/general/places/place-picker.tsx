import { ReactNode, useState } from 'react';
import useI18n from 'i18n/use-i18n';
import type Product from 'utils/vars/product';
import usePlaceSearch from 'hooks/use-place-search';
import { placeOption } from 'utils/helpers/location-helpers';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import Combobox, { type ComboboxOption } from 'components/general/inputs/combobox';

const ANYWHERE = 'anywhere';

type Props = {
  value?: PlaceDef | null;
  onChange: (place: PlaceDef | null) => void;
  product?: Product;
  setup?: boolean;
  anywhere?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseAutoFocus?: (event: Event) => void;
  children: ReactNode;
};

const PlacePicker = ({ value, onChange, product, setup, anywhere, open, onOpenChange, onCloseAutoFocus, children }: Props) => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const { places, isLoading } = usePlaceSearch(query, { product, setup, enabled: open });
  const options = [...(anywhere && !query.trim() ? [{ value: ANYWHERE, label: t('places.anywhere') }] : []), ...places.map(placeOption)];
  const selected = value === null ? { value: ANYWHERE } : value ? { value: value.ref } : null;

  const onSelect = (option: ComboboxOption) => {
    if (option.value === ANYWHERE) return onChange(null);
    const place = places.find(item => item.ref === option.value);
    if (place) onChange(place);
  };

  const onOpen = (next: boolean) => {
    if (!next) setQuery('');
    onOpenChange(next);
  };

  return (
    <Combobox
      options={options}
      value={selected}
      onChange={onSelect}
      search={{ value: query, onChange: setQuery }}
      open={open}
      onOpenChange={onOpen}
      searchPlaceholder={t('places.search')}
      emptyText={isLoading ? '' : t('places.empty')}
      onCloseAutoFocus={onCloseAutoFocus}
    >
      {children}
    </Combobox>
  );
};

export default PlacePicker;
