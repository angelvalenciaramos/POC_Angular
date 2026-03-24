import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { RestockService } from '../../core/services/restock.service';
import { IngredientService } from '../../core/services/ingredient.service';
import { SuggestionService } from '../../core/services/suggestion.service';
import { Restock, CreateRestockRequest } from '../../core/models/restock.model';
import { Ingredient } from '../../core/models/stock.model';
import { Suggestion } from '../../core/models/suggestion.model';

@Component({
  selector: 'app-restocks',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatPaginatorModule
  ],
  templateUrl: './restocks.component.html',
  styleUrl: './restocks.component.scss'
})
export class RestocksComponent implements OnInit {
  restocks: Restock[] = [];
  ingredients: Ingredient[] = [];
  approvedSuggestions: Suggestion[] = [];
  loading = true;
  showForm = false;
  submitting = false;

  // Pagination
  totalElements = 0;
  pageSize = 20;
  pageIndex = 0;

  displayedColumns = [
    'id',
    'ingredient',
    'quantity',
    'unitCost',
    'totalCost',
    'supplier',
    'suggestion',
    'restockedAt'
  ];

  restockForm: FormGroup;

  constructor(
    private restockService: RestockService,
    private ingredientService: IngredientService,
    private suggestionService: SuggestionService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.restockForm = this.fb.group({
      suggestionId:   [null],  // optional
      employeeId:     [1, Validators.required], // hardcoded — no auth yet
      ingredientId:   [null, Validators.required],
      ingredientName: ['',   Validators.required],
      quantity:       [1,    [Validators.required, Validators.min(1)]],
      unitCost:       [0,    [Validators.required, Validators.min(0.01)]],
      supplierName:   ['',   Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRestocks();
    this.loadIngredients();
    this.loadApprovedSuggestions();
  }

  // -------------------------------------------------------------------------
  // Data loading
  // -------------------------------------------------------------------------
  loadRestocks(): void {
    this.loading = true;
    this.restockService.getAll(this.pageIndex, this.pageSize).subscribe({
      next: (page) => {
        this.restocks = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load restocks', err);
        this.loading = false;
      }
    });
  }

  loadIngredients(): void {
    this.ingredientService.getAll().subscribe({
      next: (ingredients) => this.ingredients = ingredients,
      error: (err) => console.error('Failed to load ingredients', err)
    });
  }

  loadApprovedSuggestions(): void {
    this.suggestionService.getAll('APPROVED').subscribe({
      next: (page) => this.approvedSuggestions = page.content,
      error: (err) => console.error('Failed to load suggestions', err)
    });
  }

  // -------------------------------------------------------------------------
  // Form helpers
  // -------------------------------------------------------------------------

  // When a suggestion is selected, auto-fill ingredient fields
  onSuggestionSelected(): void {
    const suggestionId = this.restockForm.get('suggestionId')?.value;
    if (!suggestionId) return;

    const suggestion = this.approvedSuggestions.find(s => s.id === suggestionId);
    if (suggestion) {
      this.restockForm.patchValue({
        ingredientId:   suggestion.ingredientId,
        ingredientName: suggestion.ingredientName
      });
    }
  }

  // When ingredient is selected manually, auto-fill ingredient name
  onIngredientSelected(): void {
    const ingredientId = this.restockForm.get('ingredientId')?.value;
    const ingredient = this.ingredients.find(i => i.id === ingredientId);
    if (ingredient) {
      this.restockForm.patchValue({ ingredientName: ingredient.name });
    }
  }

  getTotalCostPreview(): number {
    const qty  = this.restockForm.get('quantity')?.value  || 0;
    const cost = this.restockForm.get('unitCost')?.value  || 0;
    return qty * cost;
  }

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------
  openForm(): void {
    this.showForm = true;
    this.restockForm.reset({ employeeId: 1 });
  }

  closeForm(): void {
    this.showForm = false;
  }

  submitRestock(): void {
    if (this.restockForm.invalid) return;

    this.submitting = true;
    const request: CreateRestockRequest = this.restockForm.value;

    this.restockService.create(request).subscribe({
      next: (restock) => {
        this.snackBar.open(`Restock #${restock.id} recorded successfully`, 'Close', { duration: 3000 });
        this.closeForm();
        this.loadRestocks();
        this.loadApprovedSuggestions(); // refresh — suggestion moves to DONE
        this.submitting = false;
      },
      error: (err) => {
        console.error('Failed to create restock', err);
        this.snackBar.open('Failed to record restock', 'Close', { duration: 3000 });
        this.submitting = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadRestocks();
  }
}