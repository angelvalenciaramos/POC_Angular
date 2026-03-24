import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { SaleService } from '../../core/services/sale.service';
import { IngredientService } from '../../core/services/ingredient.service';
import { Sale, CreateSaleRequest } from '../../core/models/sale.model';
import { Ingredient } from '../../core/models/stock.model';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatChipsModule
  ],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.scss'
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];
  ingredients: Ingredient[] = [];
  loading = true;
  showForm = false;
  submitting = false;

  // Pagination
  totalElements = 0;
  pageSize = 20;
  pageIndex = 0;

  displayedColumns = ['id', 'employee', 'total', 'items', 'status', 'soldAt', 'actions'];

  saleForm: FormGroup;

  constructor(
    private saleService: SaleService,
    private ingredientService: IngredientService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.saleForm = this.fb.group({
      employeeId: [1, Validators.required], // hardcoded for now — no auth yet
      notes: [''],
      items: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.loadSales();
    this.loadIngredients();
  }

  // -------------------------------------------------------------------------
  // Data loading
  // -------------------------------------------------------------------------
  loadSales(): void {
    this.loading = true;
    this.saleService.getAll(this.pageIndex, this.pageSize).subscribe({
      next: (page) => {
        this.sales = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load sales', err);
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

  // -------------------------------------------------------------------------
  // Form helpers
  // -------------------------------------------------------------------------
  get items(): FormArray {
    return this.saleForm.get('items') as FormArray;
  }

  addItem(): void {
    this.items.push(this.fb.group({
      ingredientId: [null, Validators.required],
      productName:  ['',   Validators.required],
      quantity:     [1,    [Validators.required, Validators.min(1)]],
      unitPrice:    [0,    [Validators.required, Validators.min(0.01)]]
    }));
  }

  removeItem(index: number): void {
    this.items.removeAt(index);
  }

  // Auto-fill product name when ingredient is selected
  onIngredientSelected(index: number): void {
    const ingredientId = this.items.at(index).get('ingredientId')?.value;
    const ingredient = this.ingredients.find(i => i.id === ingredientId);
    if (ingredient) {
      this.items.at(index).patchValue({ productName: ingredient.name });
    }
  }

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------
  openForm(): void {
    this.showForm = true;
    this.saleForm.reset({ employeeId: 1, notes: '' });
    this.items.clear();
    this.addItem(); // start with one item
  }

  closeForm(): void {
    this.showForm = false;
  }

  submitSale(): void {
    if (this.saleForm.invalid || this.items.length === 0) return;

    this.submitting = true;
    const request: CreateSaleRequest = this.saleForm.value;

    this.saleService.create(request).subscribe({
      next: (sale) => {
        this.snackBar.open(`Sale #${sale.id} created successfully`, 'Close', { duration: 3000 });
        this.closeForm();
        this.loadSales();
        this.submitting = false;
      },
      error: (err) => {
        console.error('Failed to create sale', err);
        this.snackBar.open('Failed to create sale', 'Close', { duration: 3000 });
        this.submitting = false;
      }
    });
  }

  voidSale(id: number): void {
    if (!confirm('Are you sure you want to void this sale?')) return;

    this.saleService.voidSale(id).subscribe({
      next: () => {
        this.snackBar.open(`Sale #${id} voided`, 'Close', { duration: 3000 });
        this.loadSales();
      },
      error: (err) => {
        console.error('Failed to void sale', err);
        this.snackBar.open('Failed to void sale', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSales();
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------
  getStatusClass(status: string): string {
    return status === 'COMPLETED' ? 'badge-success' : 'badge-neutral';
  }

  calculateTotal(): number {
    return this.items.controls.reduce((sum, item) => {
      return sum + (item.get('quantity')?.value * item.get('unitPrice')?.value || 0);
    }, 0);
  }
}