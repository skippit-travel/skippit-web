import PropTypes from 'prop-types';
import { useMemo, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import Chip from '@mui/material/Chip';
import CloseIcon from '@mui/icons-material/Close';
import useAutocomplete from '@mui/material/useAutocomplete';
import styled from 'styled-components';

const AutocompleteEditSC = styled.div`
  position: relative;
`;
const InputWrapperSC = styled('div')`
  width: 100%;
  border: 1px solid #d9d9d9;
  background-color: #fff;
  border-radius: 4px;
  padding: 5px;
  display: flex;
  flex-wrap: wrap;

  &:hover {
    border-color: #40a9ff;
  }

  &.focused {
    border-color: #40a9ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }

  & input {
    font-size: 14px;
    height: 30px;
    box-sizing: border-box;
    padding: 4px 6px;
    width: 0;
    min-width: 30px;
    flex-grow: 1;
    border: 0;
    margin: 0;
    outline: 0;
  }
`;

const Tag = styled(({ label, onDelete, ...props }) => (
  <div {...props}>
    <span>{label}</span>
    <CloseIcon onClick={onDelete} />
  </div>
))`
  display: flex;
  align-items: center;
  height: 24px;
  margin: 2px;
  line-height: 22px;
  background-color: #fafafa;
  border: 1px solid #e8e8e8;
  border-radius: 2px;
  box-sizing: content-box;
  padding: 0 4px 0 10px;
  outline: 0;
  overflow: hidden;

  &:focus {
    border-color: #40a9ff;
    background-color: #e6f7ff;
  }

  & span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  & svg {
    //font-size: 12px;
    cursor: pointer;
    padding: 4px;
  }
`;

const ListboxSC = styled('ul')`
  width: 100%;
  margin: 2px 0 0;
  padding: 0;
  position: absolute;
  list-style: none;
  background-color: #fff;
  overflow: auto;
  max-height: 250px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1;

  & li {
    padding: 5px 12px;
    display: flex;
    cursor: pointer;

    & span {
      flex-grow: 1;
    }

    & svg {
      color: transparent;
    }
  }

  & li[aria-selected='true'] {
    background-color: #fafafa;
    font-weight: 600;

    & svg {
      color: #1890ff;
    }
  }

  & li[data-focus='true'] {
    background-color: #e6f7ff;
    cursor: pointer;

    & svg {
      color: #000;
    }
  }
`;

const AutocompleteEdit = ({ values = [], options = [], labelKey = 'label', valueKey = 'value', enableAllOption = false, onChange }) => {
  const { t } = useI18n();
  const isAllSelected = useMemo(() => enableAllOption && options.length === values.length, [enableAllOption, values, options]);
  const optionsWithAll = useMemo(() => (
    (enableAllOption && !isAllSelected)
      ? [{ [valueKey]: 'all', [labelKey]: t('options.all') }, ...options]
      : options
  ), [labelKey, valueKey, enableAllOption, isAllSelected, options, t]);

  const onChangeWithAll = useCallback(valuesSelected => {
    const hasAllOption = !!valuesSelected
      .map(value => value[valueKey])
      .filter(value => value === 'all')
      .length;
    if (hasAllOption) {
      onChange(options);
    }
    else {
      onChange(valuesSelected);
    }
  }, [valueKey, options, onChange]);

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
    (<AutocompleteEditSC>
      <div {...getRootProps()}>
        <InputWrapperSC ref={setAnchorEl} className={focused ? 'focused' : ''}>
          {
            value.map((option, index) => (
              (<Chip
                key={index}
                variant="outlined"
                label={option[labelKey]}
                {...getTagProps({ index })}
              />)
              // <Tag
              //   label={option[labelKey]}
              //   {...getTagProps({ index })}
              // />
            ))
          }
          <input {...getInputProps()} />
        </InputWrapperSC>
      </div>
      {
        groupedOptions.length > 0 ? (
          <ListboxSC {...getListboxProps()}>
            {
              groupedOptions.map((option, index) => (
                <li key={option[valueKey]} {...getOptionProps({ option, index })}>
                  <span>{option[labelKey]}</span>
                </li>
              ))
            }
          </ListboxSC>
        ) : null
      }
    </AutocompleteEditSC>)
  );
};

AutocompleteEdit.propTypes = {
  values: PropTypes.array.isRequired,
  options: PropTypes.array.isRequired,
  labelKey: PropTypes.string,
  valueKey: PropTypes.string,
  enableAllOption: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

export default AutocompleteEdit;
