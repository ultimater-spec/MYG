import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import type { OrderStatus, PaymentStatus } from '../types/index.js';

export interface IOrderItem {
  productId: Types.ObjectId;
  sku: string;
  name: string;
  imageUrl: string;
  selectedOption?: string;
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
}

export interface IOrder extends Document {
  orderNumber: string;
  userId?: Types.ObjectId;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  items: IOrderItem[];
  couponCode?: string;
  subtotal: number;
  productDiscount: number;
  couponDiscount: number;
  shippingFee: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    sku: { type: String, required: true },
    name: { type: String, required: true },
    imageUrl: { type: String, required: true },
    selectedOption: { type: String },
    unitPrice: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    customer: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      phone: { type: String, required: true, trim: true },
    },
    shippingAddress: {
      street: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, trim: true },
      postalCode: { type: String, required: true, trim: true },
      country: { type: String, required: true, trim: true },
    },
    items: {
      type: [OrderItemSchema],
      required: true,
      validate: [(v: IOrderItem[]) => v.length > 0, 'Order must contain at least one item'],
    },
    couponCode: { type: String, uppercase: true, trim: true },
    subtotal: { type: Number, required: true, min: 0 },
    productDiscount: { type: Number, default: 0, min: 0 },
    couponDiscount: { type: Number, default: 0, min: 0 },
    shippingFee: { type: Number, default: 0, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    paymentMethod: { type: String, trim: true },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true, collection: 'orders' },
);

export const Order: Model<IOrder> =
  (mongoose.models.Order as Model<IOrder>) ?? mongoose.model<IOrder>('Order', OrderSchema);
