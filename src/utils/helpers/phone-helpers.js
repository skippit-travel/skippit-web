export const isPhoneValid = (inputNumber, country) =>
  (country.format?.replace('+', '').replaceAll(' ', '').length === inputNumber.length);