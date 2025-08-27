export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'preparing' | 'shipped' | 'in-transit' | 'delivered';
  createdAt: Date;
  shippingAddress: ShippingAddress;
  trackingNumber: string;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
}

export type Category = 'all' | 'clothing' | 'accessories' | 'electronics';