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
};

export default AdminBookingDef;
