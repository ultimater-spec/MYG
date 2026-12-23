import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export interface IWishlist extends Document {
  userId?: Types.ObjectId;
  sessionId?: string;
  productIds: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const WishlistSchema = new Schema<IWishlist>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true },
    sessionId: { type: String, unique: true, sparse: true, trim: true },
    productIds: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  },
  { timestamps: true, collection: 'wishlists' },
);

export const Wishlist: Model<IWishlist> =
  (mongoose.models.Wishlist as Model<IWishlist>) ??
  mongoose.model<IWishlist>('Wishlist', WishlistSchema);
