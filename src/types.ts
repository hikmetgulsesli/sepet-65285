export type Category = 'market' | 'giyim' | 'elektronik';

export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: Category;
  completed: boolean;
  createdAt: number;
}

export interface ShoppingListState {
  products: Product[];
  filter: Category | 'all';
  theme: 'dark' | 'light';
}
