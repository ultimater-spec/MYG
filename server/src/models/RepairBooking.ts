import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import type { RepairStatus } from '../types/index.js';

export interface IRepairBooking extends Document {
  referenceNumber: string;
  bookingId: string;
  userId?: Types.ObjectId;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  device: {
    brand: string;
    model: string;
    imeiOrSerial?: string;
    color?: string;
  };
  serviceType: string;
  issueDescription: string;
  appointmentDate: Date;
  repairStatus: RepairStatus;
  estimatedPrice?: number;
  technicianNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RepairBookingSchema = new Schema<IRepairBooking>(
  {
    referenceNumber: { type: String, required: true, unique: true, index: true, trim: true },
    /** Alias maintained for existing frontend API contract */
    bookingId: { type: String, required: true, unique: true, index: true, trim: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    customer: {
      name: { type: String, required: true, trim: true, maxlength: 120 },
      email: { type: String, required: true, trim: true, lowercase: true },
      phone: { type: String, required: true, trim: true, maxlength: 32 },
    },
    device: {
      brand: { type: String, required: true, trim: true, maxlength: 60 },
      model: { type: String, required: true, trim: true, maxlength: 80 },
      imeiOrSerial: { type: String, trim: true, maxlength: 40 },
      color: { type: String, trim: true, maxlength: 40 },
    },
    serviceType: { type: String, required: true, trim: true, maxlength: 120 },
    issueDescription: { type: String, required: true, trim: true, maxlength: 1200 },
    appointmentDate: { type: Date, required: true, index: true },
    repairStatus: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'in_diagnostics',
        'in_repair',
        'ready',
        'completed',
        'cancelled',
      ],
      default: 'pending',
      index: true,
    },
    estimatedPrice: { type: Number, min: 0 },
    technicianNotes: { type: String, trim: true, maxlength: 1200 },
  },
  { timestamps: true, collection: 'repairbookings' },
);

export const RepairBooking: Model<IRepairBooking> =
  (mongoose.models.RepairBooking as Model<IRepairBooking>) ??
  mongoose.model<IRepairBooking>('RepairBooking', RepairBookingSchema);
