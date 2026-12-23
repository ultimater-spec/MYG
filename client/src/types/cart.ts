import type { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption?: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

