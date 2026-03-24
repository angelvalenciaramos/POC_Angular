import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Coffee Shop';

  navItems = [
    { label: 'Dashboard',   icon: 'dashboard',      route: '/dashboard' },
    { label: 'Sales',       icon: 'point_of_sale',  route: '/sales' },
    { label: 'Stock',       icon: 'inventory_2',    route: '/stock' },
    { label: 'Suggestions', icon: 'notifications',  route: '/suggestions' },
    { label: 'Restocks',    icon: 'local_shipping',  route: '/restocks' },
    { label: 'Ingredients', icon: 'set_meal',        route: '/ingredients' },
  ];
}