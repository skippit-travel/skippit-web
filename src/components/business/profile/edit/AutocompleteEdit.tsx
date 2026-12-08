import useI18n from 'i18n/useI18n';
import Chip from '@mui/material/Chip';
import useAutocomplete from '@mui/material/useAutocomplete';
import styles from 'components/business/profile/edit/AutocompleteEdit.module.scss';

type Props = {
  values: any[];
  options: any[];
  labelKey?: string;
  valueKey?: string;
  enableAllOption?: boolean;
  onChange: (e: any) => void;
};

const AutocompleteEdit = ({ values = [], options = [], labelKey = 'label', valueKey = 'value', enableAllOption = false, onChange }: Props) => {
  const { t } = useI18n();
  const isAllSelected = enableAllOption && options.length === values.length;
  const optionsWithAll = (
    (enableAllOption && !isAllSelected)
      ? [{ [valueKey]: 'all', [labelKey]: t('options.all') }, ...options]
      : options
  );

  const onChangeWithAll = (valuesSelected: any) => {
    const hasAllOption = !!valuesSelected
      .map((value: any) => value[valueKey])
      .filter((value: any) => value === 'all')
      .length;
    if (hasAllOption) {
      onChange(options);
    }
    else {
      onChange(valuesSelected);
    }
  };

  const {
    getRootProps,
    getInputProps,
    getTagProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
    value,
    focused,
    setAnchorEl,
  } = useAutocomplete({
    id: 'autocomplete-edit',
    value: values,
    multiple: true,
    options: optionsWithAll,
    filterSelectedOptions: true,
    getOptionLabel: option => option[labelKey],
    isOptionEqualToValue: (option, val) => option[valueKey] === val[valueKey],
    onChange: (event, val, reason) => onChangeWithAll(val),
  });

  return (
    <div className={styles.container}>
      <div {...getRootProps()}>
        <div ref={setAnchorEl} className={`${styles.inputWrapper} ${focused ? 'focused' : ''}`}>
          {
            value.map((option, index) => (
              // eslint-disable-next-line react/jsx-key
              <Chip
                variant="outlined"
                label={option[labelKey]}
                {...getTagProps({ index })}
              />
            ))
          }
          <input {...getInputProps()} />
        </div>
      </div>
      {
        groupedOptions.length > 0 ? (
          <ul {...getListboxProps()} className={styles.listbox}>
            {
              groupedOptions.map((option, index) => (
                // eslint-disable-next-line react/jsx-key
                <li {...getOptionProps({ option, index })}>
                  <span>{option[labelKey]}</span>
                </li>
              ))
            }
          </ul>
        ) : null
      }
    </div>
  );
};

export default AutocompleteEdit;
