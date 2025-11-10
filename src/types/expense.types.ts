export interface Expense {
  id: number;
  amount: number;
  date: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  attachment: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  isUpdated: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  isActive?: boolean;
}

export interface SubCategory {
  id: string;
  name: string;
  categoryId?: string;
  description?: string;
  isActive?: boolean;
}

export interface ExpenseFormData {
  amount: number;
  date: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  attachment?: File | null;
  location: string;
}

export interface ExpenseFilters {
  categoryId?: string;
  subCategoryId?: string;
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}
