import { ChangeEvent } from 'react';
import Slider from '@mui/material/Slider';
import PriceInput from 'components/general/inputs/price-input';
import { PRICE_TO_DEFAULT } from 'utils/helpers/search-helpers';
import styles from 'components/general/inputs/price-range.module.scss';

type Props = {
  value?: (number | string)[];
  max?: number;
  minDistance?: number;
  labelMin?: string;
  labelMax?: string;
  onChange: (value: number[]) => void;
};

const PriceRange = ({ value = [], max = PRICE_TO_DEFAULT, minDistance = 50, labelMin, labelMax, onChange }: Props) => {
  const _value = [value[0] ? Number(value[0]) : 0, value[1] ? Number(value[1]) : max];

  const handleChange = (_event: Event, newValue: number | number[], activeThumb: number) => {
    if (!Array.isArray(newValue)) return;
    if (activeThumb === 0) {
      onChange([Math.min(newValue[0], _value[1] - minDistance), _value[1]]);
    } else {
      onChange([_value[0], Math.max(newValue[1], _value[0] + minDistance)])
    }
  };

  const handleInputChange = (valueIndex: number) => (event: ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value === '' ? 0 : Number(event.target.value);
    if (valueIndex === 0) {
      onChange([newValue, _value[1]]);
    } else if (valueIndex === 1) {
      onChange([_value[0], newValue]);
    }
  }

  const handleInputBlur = (valueIndex: number) => {
    if (_value[valueIndex] < 0) {
      onChange([0, _value[1]]);
    } else if (_value[valueIndex] > max) {
      onChange([_value[0], max]);
    }
  }

  return (
    <div>
      <Slider
        value={_value}
        min={0}
        max={max}
        step={5}
        onChange={handleChange}
        disableSwap
      />
      <div className={styles.inputs}>
        <PriceInput
          label={labelMin}
          value={_value[0]}
          size="small"
          variant='outlined'
          decimalScale={0}
          onChange={handleInputChange(0)}
          onBlur={() => handleInputBlur(0)}
          sx={{ width: '130px' }}
        />
        <PriceInput
          label={labelMax}
          value={_value[1]}
          size="small"
          variant='outlined'
          decimalScale={0}
          onChange={handleInputChange(1)}
          onBlur={() => handleInputBlur(1)}
          sx={{ width: '130px' }}
        />
      </div>
    </div>
  );
};

export default PriceRange;
