import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { IngredientService } from '../../core/services/ingredient.service';
import { Ingredient } from '../../core/models/stock.model';

@Component({
  selector: 'app-ingredients',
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
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatSlideToggleModule
  ],
  templateUrl: './ingredients.component.html',
  styleUrl: './ingredients.component.scss'
})
export class IngredientsComponent implements OnInit {
  ingredients: Ingredient[] = [];
  loading = true;
  showForm = false;
  submitting = false;
  editingId: number | null = null; // null = creating, number = editing

  displayedColumns = ['name', 'unit', 'category', 'active', 'createdAt', 'actions'];

  unitOptions = ['KG', 'GRAMS', 'LITRES', 'ML', 'UNITS'];
  categoryOptions = ['coffee', 'dairy', 'syrup', 'packaging', 'other'];

  ingredientForm: FormGroup;

  constructor(
    private ingredientService: IngredientService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.ingredientForm = this.fb.group({
      name:     ['', Validators.required],
      unit:     ['', Validators.required],
      category: ['', Validators.required],
      active:   [true]
    });
  }

  ngOnInit(): void {
    this.loadIngredients();
  }

  loadIngredients(): void {
    this.loading = true;
    this.ingredientService.getAll().subscribe({
      next: (ingredients) => {
        this.ingredients = ingredients;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load ingredients', err);
        this.loading = false;
      }
    });
  }

  // -------------------------------------------------------------------------
  // Form helpers
  // -------------------------------------------------------------------------
  openCreateForm(): void {
    this.editingId = null;
    this.ingredientForm.reset({ active: true });
    this.showForm = true;
  }

  openEditForm(ingredient: Ingredient): void {
    this.editingId = ingredient.id;
    this.ingredientForm.patchValue({
      name:     ingredient.name,
      unit:     ingredient.unit,
      category: ingredient.category,
      active:   ingredient.active
    });
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  get isEditing(): boolean {
    return this.editingId !== null;
  }

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------
  submit(): void {
    if (this.ingredientForm.invalid) return;

    this.submitting = true;
    const value = this.ingredientForm.value;

    const request$ = this.isEditing
      ? this.ingredientService.update(this.editingId!, value)
      : this.ingredientService.create(value);

    request$.subscribe({
      next: (ingredient) => {
        const msg = this.isEditing
          ? `${ingredient.name} updated`
          : `${ingredient.name} created`;
        this.snackBar.open(msg, 'Close', { duration: 3000 });
        this.closeForm();
        this.loadIngredients();
        this.submitting = false;
      },
      error: (err) => {
        console.error('Failed to save ingredient', err);
        this.snackBar.open('Failed to save ingredient', 'Close', { duration: 3000 });
        this.submitting = false;
      }
    });
  }

  getCategoryClass(category: string): string {
    const map: Record<string, string> = {
      coffee:    'badge-info',
      dairy:     'badge-success',
      syrup:     'badge-warning',
      packaging: 'badge-neutral',
      other:     'badge-neutral'
    };
    return map[category] || 'badge-neutral';
  }
}