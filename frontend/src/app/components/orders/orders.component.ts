import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeaShopService } from '../../services/tea-shop.service';

declare const lucide: any;

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html'
})
export class OrdersComponent implements OnInit {
  constructor(public svc: TeaShopService) {}
  ngOnInit() { setTimeout(() => lucide.createIcons(), 0); }

  statusColor(status: string): string {
    return status === 'pending' ? 'text-yellow-400'
         : status === 'preparing' ? 'text-blue-400'
         : 'text-green-400';
  }
}
