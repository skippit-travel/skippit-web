type SkippitSettingsDef = {
  vat: '' | number;
  commission: '' | number;
  commissionType?: string;
  skipPayment?: boolean;
  highSeasonDateFrom?: Date | null;
  highSeasonDateTo?: Date | null;
  lowSeasonFullRefundDays?: '' | number;
  lowSeasonPartialRefundDays?: '' | number;
  highSeasonFullRefundDays?: '' | number;
  highSeasonPartialRefundDays?: '' | number;
};

export default SkippitSettingsDef;