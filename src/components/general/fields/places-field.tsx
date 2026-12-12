import useFormField from 'components/general/fields/use-form-field';
import PlacesInput from 'components/general/places/places-input';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';

type Props = {
  name: string;
  addLabel: string;
};

const PlacesField = ({ name, addLabel }: Props) => {
  const { field, helpers, error } = useFormField<PlaceDef[]>(name);
  const onChange = (places: PlaceDef[]) => {
    helpers.setTouched(true, false);
    helpers.setValue(places);
  };
  return <PlacesInput value={field.value ?? []} onChange={onChange} addLabel={addLabel} error={error} />;
};

export default PlacesField;
