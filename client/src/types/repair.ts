export interface RepairServiceItem {
  id: string;
  code: string;
  name: string;
  description: string;
  startingPrice: number;
  turnaround: string;
  warranty: string;
}

export interface RepairBookingPayload {
  customerName: string;
  email: string;
  phone: string;
  deviceBrand: string;
  deviceModel: string;
  serviceType: string;
  preferredDate: string;
  notes?: string;
}

export interface RepairBookingResponse {
  bookingId: string;
  status: 'pending' | 'confirmed' | 'in_diagnostics';
  message: string;
}

