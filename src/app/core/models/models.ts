export interface User {
  id: string;
  name: string;
  email: string;
}

export interface FoodItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  rating: number;
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

export interface Order {
  _id?: string;
  userId: string;
  items: { foodId: string; quantity: number }[];
  shippingAddress: string;
  paymentMethod: string;
  totalAmount: number;
}
