import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { StockService } from '../../core/services/stock.service';
import { SuggestionService } from '../../core/services/suggestion.service';
import { StockLevel } from '../../core/models/stock.model';
import { Suggestion } from '../../core/models/suggestion.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  stockLevels: StockLevel[] = [];
  lowStockItems: StockLevel[] = [];
  pendingSuggestions: Suggestion[] = [];
  loading = true;

  // Columns shown in the low stock table
  displayedColumns = ['name', 'quantity', 'threshold', 'status'];

  constructor(
    private stockService: StockService,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;

    // Load stock levels
    this.stockService.getAllStock().subscribe({
      next: (levels) => {
        this.stockLevels = levels;
        this.lowStockItems = levels.filter(l => l.quantity < l.minThreshold);
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load stock', err);
        this.loading = false;
      }
    });

    // Load pending suggestions
    this.suggestionService.getAll('PENDING').subscribe({
      next: (page) => {
        this.pendingSuggestions = page.content;
      },
      error: (err) => console.error('Failed to load suggestions', err)
    });
  }

  get totalIngredients(): number {
    return this.stockLevels.length;
  }

  get lowStockCount(): number {
    return this.lowStockItems.length;
  }

  get pendingCount(): number {
    return this.pendingSuggestions.length;
  }
}