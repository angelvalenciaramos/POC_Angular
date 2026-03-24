import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { StockService } from '../../core/services/stock.service';
import { StockLevel } from '../../core/models/stock.model';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.scss'
})
export class StockComponent implements OnInit {
  stockLevels: StockLevel[] = [];
  loading = true;

  displayedColumns = [
    'ingredient',
    'quantity',
    'threshold',
    'lastSale',
    'lastRestock',
    'status'
  ];

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.loadStock();
  }

  loadStock(): void {
    this.loading = true;
    this.stockService.getAllStock().subscribe({
      next: (levels) => {
        this.stockLevels = levels;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load stock levels', err);
        this.loading = false;
      }
    });
  }

  isLow(level: StockLevel): boolean {
    return level.quantity < level.minThreshold;
  }

  getStatusClass(level: StockLevel): string {
    return this.isLow(level) ? 'badge-danger' : 'badge-success';
  }

  getStatusLabel(level: StockLevel): string {
    return this.isLow(level) ? 'LOW' : 'OK';
  }
}