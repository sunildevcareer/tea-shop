import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TeaShopService } from '../../services/tea-shop.service';
import { MenuItem } from '../../models/models';

@Component({
  selector: 'app-customer-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-order.component.html'
})
export class CustomerOrderComponent implements OnInit, OnDestroy {
  tableId = '1';
  categories = ['all', 'tea', 'snack', 'combo'];
  activeCategory = 'all';
  showCart = false;
  orderPlaced = false;

  constructor(
    public svc: TeaShopService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.tableId = this.route.snapshot.paramMap.get('tableId') ?? '1';
    this.svc.clearCart();
  }

  ngOnDestroy() { this.svc.clearCart(); }

  get filteredItems(): MenuItem[] {
    return this.activeCategory === 'all'
      ? this.svc.menuItems
      : this.svc.menuItems.filter(i => i.category === this.activeCategory);
  }

  cartQty(itemId: string): number {
    return this.svc.cart().find(c => c.item.id === itemId)?.quantity ?? 0;
  }

  placeOrder() {
    if (this.svc.placeOrder(this.tableId)) {
      this.orderPlaced = true;
      this.showCart = false;
    }
  }

  backToHome() { this.router.navigate(['/']); }
}
