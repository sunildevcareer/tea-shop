import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeaShopService } from '../../services/tea-shop.service';
import { MenuItem } from '../../models/models';

declare const lucide: any;

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {
  categories = ['all', 'tea', 'snack', 'combo'];
  activeCategory = 'all';
  tableNumber = '1';
  addingId: string | null = null;

  constructor(public svc: TeaShopService) {}

  ngOnInit() { setTimeout(() => lucide.createIcons(), 0); }

  get filteredItems(): MenuItem[] {
    return this.activeCategory === 'all'
      ? this.svc.menuItems
      : this.svc.menuItems.filter(i => i.category === this.activeCategory);
  }

  setCategory(cat: string) {
    this.activeCategory = cat;
  }

  async addItem(item: MenuItem) {
    this.addingId = item.id;
    this.svc.addOrder(item, this.tableNumber);
    setTimeout(() => { this.addingId = null; }, 600);
  }
}
