import { env } from '@/config/env';
import { repairServicesData } from '@/data/repairs';
import type { ApiResponse } from '@/types/api';
import type {
  RepairBookingPayload,
  RepairBookingResponse,
  RepairServiceItem,
} from '@/types/repair';
import { apiRequest } from './apiClient';

export async function getRepairServices(): Promise<RepairServiceItem[]> {
  if (!env.useLiveApi) {
    return repairServicesData;
  }

  try {
    const res = await apiRequest<ApiResponse<RepairServiceItem[]>>('/repairs/services');
    return res.data;
  } catch {
    return repairServicesData;
  }
}

export async function submitRepairBooking(
  payload: RepairBookingPayload,
): Promise<RepairBookingResponse> {
  if (!env.useLiveApi) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      bookingId: `MYG-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'pending',
      message:
        'Booking request captured locally. Connect VITE_USE_LIVE_API=true with MongoDB to persist bookings.',
    };
  }

  const res = await apiRequest<ApiResponse<RepairBookingResponse>>('/repairs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return res.data;
}

