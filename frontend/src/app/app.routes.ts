import { Routes } from '@angular/router';
import { HeroComponent }          from './components/hero/hero.component';
import { MenuComponent }          from './components/menu/menu.component';
import { OrdersComponent }        from './components/orders/orders.component';
import { AdminComponent }         from './components/admin/admin.component';
import { CustomerOrderComponent } from './components/customer-order/customer-order.component';

export const routes: Routes = [
  { path: '',                component: HeroComponent },
  { path: 'menu',            component: MenuComponent },
  { path: 'orders',          component: OrdersComponent },
  { path: 'admin',           component: AdminComponent },
  { path: 'order/:tableId',  component: CustomerOrderComponent },
  { path: '**',              redirectTo: '' }
];
