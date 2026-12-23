import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export interface ICartItem {
  productId: Types.ObjectId;
  selectedOption?: string;
  quantity: number;
  unitPriceSnapshot: number;
}

export interface ICart extends Document {
  userId?: Types.ObjectId;
  sessionId?: string;
  items: ICartItem[];
  couponCode?: string;
  updatedAt: Date;
  createdAt: Date;
}

const CartItemSchema = new Schema<ICartItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    selectedOption: { type: String, trim: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    unitPriceSnapshot: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const CartSchema = new Schema<ICart>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true },
    sessionId: { type: String, unique: true, sparse: true, trim: true },
    items: { type: [CartItemSchema], default: [] },
    couponCode: { type: String, uppercase: true, trim: true },
  },
  { timestamps: true, collection: 'carts' },
);

export const Cart: Model<ICart> =
  (mongoose.models.Cart as Model<ICart>) ?? mongoose.model<ICart>('Cart', CartSchema);
