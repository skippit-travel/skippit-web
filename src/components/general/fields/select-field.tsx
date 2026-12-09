import SelectInput, { type OptionValue, type SelectOption } from 'components/general/inputs/select-input';
import MultiSelectInput from 'components/general/inputs/multi-select-input';
import useFormField from 'components/general/fields/use-form-field';

type Props = {
  name: string;
  errorName?: string;
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  required?: boolean;
  multiple?: boolean;
  allOption?: boolean;
  onChange?: (value: OptionValue) => void;
  className?: string;
};

const SelectField = ({ name, errorName, multiple, allOption, onChange, ...props }: Props) => {
  const { field, helpers, error } = useFormField<OptionValue | OptionValue[] | null>(name, errorName);
  const onBlur = () => helpers.setTouched(true);
  if (multiple || allOption) {
    return (
      <MultiSelectInput
        {...props}
        name={name}
        value={Array.isArray(field.value) ? field.value : []}
        error={error}
        allOption={allOption}
        onChange={helpers.setValue}
        onBlur={onBlur}
      />
    );
  }
  return (
    <SelectInput
      {...props}
      name={name}
      value={Array.isArray(field.value) ? null : field.value}
      error={error}
      onChange={onChange ?? helpers.setValue}
      onBlur={onBlur}
    />
  );
};

export default SelectField;
