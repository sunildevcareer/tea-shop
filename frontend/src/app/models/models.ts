export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'tea' | 'snack' | 'combo';
  emoji: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  __backendId?: string;
  item_name: string;
  item_price: number;
  item_category: string;
  quantity: number;
  status: 'pending' | 'preparing' | 'completed';
  table_number: string;
  created_at: string;
}
