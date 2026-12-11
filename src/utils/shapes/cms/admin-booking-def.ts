import type * as Api from 'utils/shapes/api-types';

type AdminBookingDef = {
  id: number;
  customerName: string;
  customerEmail?: string;
  productName: string;
  from: string;
  to: string;
  guests?: number;
  total?: number;
  bookStatus: string;
  paymentStatus: string;
  requireApproval?: boolean;
  cardAuthorized: boolean;
  refundAmount?: number;
  refundedAt?: string;
  message?: string;
  marina?: string;
  charterCompany?: Api.CharterCompanyResponse;
};

export default AdminBookingDef;
