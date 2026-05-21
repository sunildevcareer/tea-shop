import { Injectable, signal, computed } from '@angular/core';
import { MenuItem, CartItem, Order } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TeaShopService {
  readonly menuItems: MenuItem[] = [
    { id: 'm1', name: 'Matcha Latte',   price: 5.50, category: 'tea',   emoji: '🍵' },
    { id: 'm2', name: 'Earl Grey',      price: 4.00, category: 'tea',   emoji: '☕' },
    { id: 'm3', name: 'Jasmine Pearl',  price: 4.50, category: 'tea',   emoji: '🌸' },
    { id: 'm4', name: 'Chai Spice',     price: 5.00, category: 'tea',   emoji: '🫖' },
    { id: 'm5', name: 'Mochi Bites',    price: 3.50, category: 'snack', emoji: '🍡' },
    { id: 'm6', name: 'Honey Toast',    price: 4.50, category: 'snack', emoji: '🍞' },
    { id: 'm7', name: 'Sesame Cookie',  price: 2.50, category: 'snack', emoji: '🍪' },
    { id: 'm8', name: 'Matcha + Mochi', price: 7.50, category: 'combo', emoji: '🎁' },
    { id: 'm9', name: 'Earl + Toast',   price: 7.00, category: 'combo', emoji: '🎀' },
  ];

  orders = signal<Order[]>([]);
  cart   = signal<CartItem[]>([]);
  toast  = signal<string>('');

  cartTotal = computed(() =>
    this.cart().reduce((sum, c) => sum + c.item.price * c.quantity, 0)
  );
  cartCount = computed(() =>
    this.cart().reduce((sum, c) => sum + c.quantity, 0)
  );

  private toastTimer: any;

  // ── Cart ──────────────────────────────────────────────
  addToCart(item: MenuItem): void {
    this.cart.update(cart => {
      const existing = cart.find(c => c.item.id === item.id);
      if (existing) {
        return cart.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...cart, { item, quantity: 1 }];
    });
  }

  removeFromCart(itemId: string): void {
    this.cart.update(cart => {
      const existing = cart.find(c => c.item.id === itemId);
      if (!existing) return cart;
      if (existing.quantity === 1) return cart.filter(c => c.item.id !== itemId);
      return cart.map(c => c.item.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
    });
  }

  clearCart(): void { this.cart.set([]); }

  placeOrder(tableNumber: string): boolean {
    const items = this.cart();
    if (!items.length) return false;
    const newOrders: Order[] = items.map(c => ({
      __backendId: crypto.randomUUID(),
      item_name: c.item.name,
      item_price: c.item.price,
      item_category: c.item.category,
      quantity: c.quantity,
      status: 'pending',
      table_number: tableNumber,
      created_at: new Date().toISOString()
    }));
    this.orders.update(o => [...o, ...newOrders]);
    this.clearCart();
    this.showToast('Order placed! 🍵');
    return true;
  }

  // ── Direct add (admin/menu view) ──────────────────────
  addOrder(item: MenuItem, tableNumber: string): void {
    if (this.orders().length >= 999) { this.showToast('Order limit reached'); return; }
    this.orders.update(o => [...o, {
      __backendId: crypto.randomUUID(),
      item_name: item.name,
      item_price: item.price,
      item_category: item.category,
      quantity: 1,
      status: 'pending',
      table_number: tableNumber,
      created_at: new Date().toISOString()
    }]);
    this.showToast(`${item.name} added!`);
  }

  updateStatus(id: string, status: Order['status']): void {
    this.orders.update(orders =>
      orders.map(o => o.__backendId === id ? { ...o, status } : o)
    );
  }

  deleteOrder(id: string): void {
    this.orders.update(orders => orders.filter(o => o.__backendId !== id));
  }

  showToast(msg: string): void {
    this.toast.set(msg);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(''), 2500);
  }
}
