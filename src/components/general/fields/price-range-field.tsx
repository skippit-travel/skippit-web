import PriceRange from 'components/general/inputs/price-range';
import useFormField from 'components/general/fields/use-form-field';

type Props = { name: string; labelMin?: string; labelMax?: string };

const PriceRangeField = ({ name, ...props }: Props) => {
  const { field, helpers } = useFormField<(number | string)[]>(name);
  return <PriceRange {...props} value={field.value} onChange={helpers.setValue} />;
};

export default PriceRangeField;
