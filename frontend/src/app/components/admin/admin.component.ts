import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeaShopService } from '../../services/tea-shop.service';
import { Order } from '../../models/models';

declare const lucide: any;

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  constructor(public svc: TeaShopService) {}

  ngOnInit() { setTimeout(() => lucide.createIcons(), 0); }

  get total()     { return this.svc.orders().length; }
  get pending()   { return this.svc.orders().filter(o => o.status === 'pending').length; }
  get completed() { return this.svc.orders().filter(o => o.status === 'completed').length; }

  updateStatus(id: string, event: Event) {
    const status = (event.target as HTMLSelectElement).value as Order['status'];
    this.svc.updateStatus(id, status);
  }

  deleteOrder(id: string) { this.svc.deleteOrder(id); }

  formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
