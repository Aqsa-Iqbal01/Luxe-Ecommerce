export interface Product {
  id: string;
  name: string;
  category: 'women' | 'men' | 'shoes' | 'accessories' | 'bags';
  price: number;
  image: string;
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
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
  customerEmail: string;
}
