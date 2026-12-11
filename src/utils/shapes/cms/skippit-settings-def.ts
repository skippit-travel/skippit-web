type SkippitSettingsDef = {
  vat: '' | number;
  commission: '' | number;
  commissionType?: string;
  skipPayment?: boolean;
  highSeasonDateFrom?: string | null;
  highSeasonDateTo?: string | null;
  lowSeasonFullRefundDays?: '' | number;
  lowSeasonPartialRefundDays?: '' | number;
  highSeasonFullRefundDays?: '' | number;
  highSeasonPartialRefundDays?: '' | number;
  partialRefundPercent?: '' | number;
  payoutDelayDays?: '' | number;
};

export default SkippitSettingsDef;