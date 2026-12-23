export type CategorySlug =
  | 'new-smartphones'
  | 'refurbished-smartphones'
  | 'perfumes'
  | 'watches'
  | 'accessories'
  | 'repair-services';

export type ProductCondition =
  | 'new'
  | 'used'
  | 'refurbished'
  | 'luxury'
  | 'accessory'
  | 'service';

export type RefurbishedGrade = 'A+' | 'A' | 'B';

export type UserRole = 'customer' | 'technician' | 'admin';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export type RepairStatus =
  | 'pending'
  | 'confirmed'
  | 'in_diagnostics'
  | 'in_repair'
  | 'ready'
  | 'completed'
  | 'cancelled';

export type CouponDiscountType = 'percentage' | 'fixed';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductOption {
  label: string;
  values: string[];
}
