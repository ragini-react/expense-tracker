import { apiService } from './api.service';
import { API_ENDPOINTS } from '../constants/api.constants';
import { Expense, ExpenseFormData, Category, SubCategory } from '../types/expense.types';

export class ExpenseService {
    async addExpense(expenseData: ExpenseFormData): Promise<Expense> {
        // Generate a unique ID (in a real app, this would be handled by the backend)
        const newExpense = {
            ...expenseData,
            id: Date.now(), // Simple ID generation
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isUpdated: false,
            attachment: expenseData.attachment?.name || '', // Convert File to string
        };

        return apiService.post<Expense>(API_ENDPOINTS.EXPENSES, newExpense);
    }

    async getExpenses(): Promise<Expense[]> {
        return apiService.get<Expense[]>(API_ENDPOINTS.EXPENSES);
    }

    async getExpenseById(id: number): Promise<Expense> {
        return apiService.get<Expense>(`${API_ENDPOINTS.EXPENSES}/${id}`);
    }

    async updateExpense(id: number, expenseData: Partial<ExpenseFormData>): Promise<Expense> {
        const updatedExpense = {
            ...expenseData,
            updatedAt: new Date().toISOString(),
            isUpdated: true,
        };

        return apiService.put<Expense>(`${API_ENDPOINTS.EXPENSES}/${id}`, updatedExpense);
    }

    async deleteExpense(id: number): Promise<void> {
        return apiService.delete<void>(`${API_ENDPOINTS.EXPENSES}/${id}`);
    }

    async getCategories(): Promise<Category[]> {
        return apiService.get<Category[]>(API_ENDPOINTS.CATEGORIES);
    }

    async getSubCategories(): Promise<SubCategory[]> {
        return apiService.get<SubCategory[]>(API_ENDPOINTS.SUB_CATEGORIES);
    }

    async addCategory(categoryName: string): Promise<Category> {
        const newCategory = {
            id: Date.now().toString(), // Generate unique ID
            name: categoryName.trim()
        };

        return apiService.post<Category>(API_ENDPOINTS.CATEGORIES, newCategory);
    }

    async addSubCategory(subCategoryName: string): Promise<SubCategory> {
        const newSubCategory = {
            id: Date.now().toString(), // Generate unique ID
            name: subCategoryName.trim()
        };

        return apiService.post<SubCategory>(API_ENDPOINTS.SUB_CATEGORIES, newSubCategory);
    }

    async deleteCategory(id: string): Promise<void> {
        return apiService.delete<void>(`${API_ENDPOINTS.CATEGORIES}/${id}`);
    }

    async deleteSubCategory(id: string): Promise<void> {
        return apiService.delete<void>(`${API_ENDPOINTS.SUB_CATEGORIES}/${id}`);
    }
}

// Create a singleton instance
export const expenseService = new ExpenseService();
