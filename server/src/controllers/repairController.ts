import type { Request, Response } from 'express';
import { z } from 'zod';
import { RepairBooking } from '../models/RepairBooking.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createRepairBookingSchema = z.object({
  customerName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(32),
  deviceBrand: z.string().min(2).max(60),
  deviceModel: z.string().min(2).max(80),
  imeiOrSerial: z.string().max(40).optional(),
  serviceType: z.string().min(2).max(120),
  preferredDate: z.string().min(4).max(32),
  issueDescription: z.string().max(1200).optional(),
  notes: z.string().max(1200).optional(),
});

export const updateRepairStatusSchema = z.object({
  repairStatus: z.enum([
    'pending',
    'confirmed',
    'in_diagnostics',
    'in_repair',
    'ready',
    'completed',
    'cancelled',
  ]),
  technicianNotes: z.string().max(1200).optional(),
});

const repairCatalog = [
  {
    id: 'rep-01',
    code: 'SRV-01',
    name: 'OLED & Glass Display Replacement',
    description: 'Cracked glass, dead pixels, or unresponsive touch restored with fresh weather seals.',
    startingPrice: 99,
    turnaround: '45–60 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-02',
    code: 'SRV-02',
    name: 'Battery Health Renewal',
    description: 'High-cycle OEM-spec cells installed with full charge-controller diagnostics.',
    startingPrice: 59,
    turnaround: '35–45 min',
    warranty: '180-day coverage',
  },
  {
    id: 'rep-03',
    code: 'SRV-03',
    name: 'Charging Port & Audio Restoration',
    description: 'Ultrasonic cleaning or modular replacement for USB-C, Lightning, mic, and speakers.',
    startingPrice: 49,
    turnaround: '60 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-04',
    code: 'SRV-04',
    name: 'Camera Module & Lens Glass',
    description: 'Optical focus calibration and sapphire lens replacement for sharp capture quality.',
    startingPrice: 79,
    turnaround: '60–90 min',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-05',
    code: 'SRV-05',
    name: 'Liquid Ingress & Board Diagnostics',
    description: 'Immediate ultrasonic corrosion treatment and micro-soldering evaluation.',
    startingPrice: 69,
    turnaround: '24–48 hrs',
    warranty: '90-day coverage',
  },
  {
    id: 'rep-06',
    code: 'SRV-06',
    name: 'Full 62-Point Device Health Audit',
    description: 'Comprehensive inspection of battery cycles, thermals, cameras, sensors, and network.',
    startingPrice: 29,
    turnaround: '30 min',
    warranty: 'Report included',
  },
];

export const listRepairServices = (_req: Request, res: Response): void => {
  res.json({
    success: true,
    data: repairCatalog,
  });
};

export const listRepairBookings = asyncHandler(async (_req: Request, res: Response) => {
  const bookings = await RepairBooking.find().sort({ createdAt: -1 }).limit(50).lean();
  res.json({
    success: true,
    data: bookings.map(({ _id, ...rest }) => ({ id: String(_id), ...rest })),
  });
});

export const getRepairByReference = asyncHandler(async (req: Request, res: Response) => {
  const ref = String(req.params.reference).trim();
  const booking = await RepairBooking.findOne({
    $or: [{ referenceNumber: ref }, { bookingId: ref }],
  }).lean();

  if (!booking) {
    throw new ApiError(404, `Repair booking '${ref}' not found`);
  }

  const { _id, ...rest } = booking;
  res.json({
    success: true,
    data: { id: String(_id), ...rest },
  });
});

export const createRepairBooking = asyncHandler(async (req: Request, res: Response) => {
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  const referenceNumber = `MYG-REP-${randomCode}`;
  const body = req.body as z.infer<typeof createRepairBookingSchema>;
  const appointmentDate = new Date(body.preferredDate);

  if (Number.isNaN(appointmentDate.getTime())) {
    throw new ApiError(400, 'Invalid appointment date format.');
  }

  const booking = await RepairBooking.create({
    referenceNumber,
    bookingId: referenceNumber,
    customer: {
      name: body.customerName,
      email: body.email,
      phone: body.phone,
    },
    device: {
      brand: body.deviceBrand,
      model: body.deviceModel,
      imeiOrSerial: body.imeiOrSerial,
    },
    serviceType: body.serviceType,
    issueDescription: body.issueDescription?.trim() || body.notes?.trim() || body.serviceType,
    appointmentDate,
    repairStatus: 'pending',
  });

  res.status(201).json({
    success: true,
    data: {
      bookingId: booking.bookingId,
      referenceNumber: booking.referenceNumber,
      status: booking.repairStatus,
      repairStatus: booking.repairStatus,
      message: 'Your MYG Repair Lab slot has been registered.',
    },
  });
});

export const updateRepairBookingStatus = asyncHandler(async (req: Request, res: Response) => {
  const ref = String(req.params.reference).trim();
  const body = req.body as z.infer<typeof updateRepairStatusSchema>;

  const updated = await RepairBooking.findOneAndUpdate(
    { $or: [{ referenceNumber: ref }, { bookingId: ref }] },
    {
      $set: {
        repairStatus: body.repairStatus,
        ...(body.technicianNotes !== undefined ? { technicianNotes: body.technicianNotes } : {}),
      },
    },
    { new: true, runValidators: true },
  ).lean();

  if (!updated) {
    throw new ApiError(404, `Repair booking '${ref}' not found`);
  }

  const { _id, ...rest } = updated;
  res.json({
    success: true,
    data: { id: String(_id), ...rest },
  });
});
