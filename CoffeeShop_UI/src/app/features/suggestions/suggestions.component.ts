import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { SuggestionService } from '../../core/services/suggestion.service';
import { Suggestion, SuggestionStatus } from '../../core/models/suggestion.model';

@Component({
  selector: 'app-suggestions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatPaginatorModule
  ],
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.scss'
})
export class SuggestionsComponent implements OnInit {
  suggestions: Suggestion[] = [];
  loading = true;

  // Filter
  selectedStatus: SuggestionStatus | '' = 'PENDING';
  statusOptions: { label: string; value: SuggestionStatus | '' }[] = [
    { label: 'All',       value: ''          },
    { label: 'Pending',   value: 'PENDING'   },
    { label: 'Approved',  value: 'APPROVED'  },
    { label: 'Done',      value: 'DONE'      },
    { label: 'Dismissed', value: 'DISMISSED' }
  ];

  // Pagination
  totalElements = 0;
  pageSize = 20;
  pageIndex = 0;

  displayedColumns = [
    'ingredient',
    'currentLevel',
    'threshold',
    'status',
    'createdAt',
    'resolvedAt',
    'actions'
  ];

  constructor(
    private suggestionService: SuggestionService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.loading = true;
    const status = this.selectedStatus || undefined;

    this.suggestionService.getAll(status as SuggestionStatus, this.pageIndex, this.pageSize).subscribe({
      next: (page) => {
        this.suggestions = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load suggestions', err);
        this.loading = false;
      }
    });
  }

  onStatusFilterChange(): void {
    this.pageIndex = 0;
    this.loadSuggestions();
  }

  approve(id: number): void {
    this.suggestionService.approve(id).subscribe({
      next: () => {
        this.snackBar.open('Suggestion approved', 'Close', { duration: 3000 });
        this.loadSuggestions();
      },
      error: (err) => {
        console.error('Failed to approve suggestion', err);
        this.snackBar.open('Failed to approve suggestion', 'Close', { duration: 3000 });
      }
    });
  }

  dismiss(id: number): void {
    if (!confirm('Are you sure you want to dismiss this suggestion?')) return;

    this.suggestionService.dismiss(id).subscribe({
      next: () => {
        this.snackBar.open('Suggestion dismissed', 'Close', { duration: 3000 });
        this.loadSuggestions();
      },
      error: (err) => {
        console.error('Failed to dismiss suggestion', err);
        this.snackBar.open('Failed to dismiss suggestion', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSuggestions();
  }

  getStatusClass(status: SuggestionStatus): string {
    const map: Record<SuggestionStatus, string> = {
      PENDING:   'badge-warning',
      APPROVED:  'badge-info',
      DONE:      'badge-success',
      DISMISSED: 'badge-neutral'
    };
    return map[status];
  }

  getStatusIcon(status: SuggestionStatus): string {
    const map: Record<SuggestionStatus, string> = {
      PENDING:   'hourglass_empty',
      APPROVED:  'thumb_up',
      DONE:      'check_circle',
      DISMISSED: 'cancel'
    };
    return map[status];
  }

  isPending(suggestion: Suggestion): boolean {
    return suggestion.status === 'PENDING';
  }
}