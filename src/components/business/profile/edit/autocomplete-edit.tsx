import useI18n from 'i18n/use-i18n';
import Chip from '@mui/material/Chip';
import useAutocomplete from '@mui/material/useAutocomplete';
import styles from 'components/business/profile/edit/autocomplete-edit.module.scss';

export type EditOption = { value: number | string; label: string };

type Props = {
  values: EditOption[];
  options: EditOption[];
  enableAllOption?: boolean;
  onChange: (values: EditOption[]) => void;
};

const ALL = 'all';

const AutocompleteEdit = ({ values, options, enableAllOption = false, onChange }: Props) => {
  const { t } = useI18n();
  const isAllSelected = enableAllOption && options.length === values.length;
  const optionsWithAll = (
    (enableAllOption && !isAllSelected)
      ? [{ value: ALL, label: t('options.all') }, ...options]
      : options
  );

  const onChangeWithAll = (valuesSelected: EditOption[]) => {
    if (valuesSelected.some(option => option.value === ALL)) {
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
    getOptionLabel: option => option.label,
    isOptionEqualToValue: (option, val) => option.value === val.value,
    onChange: (event, val) => onChangeWithAll(val),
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
                label={option.label}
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
                  <span>{option.label}</span>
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
