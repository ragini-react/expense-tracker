import { useState, useEffect } from 'react';
import { Expense, Category, SubCategory } from '../types';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/api.constants';

interface UseExpenseDataReturn {
  expenses: Expense[];
  categories: Category[];
  subCategories: SubCategory[];
  loading: boolean;
  error: string | null;
  refetchData: () => void;
}

export const useExpenseData = (): UseExpenseDataReturn => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [expensesResponse, categoriesResponse, subCategoriesResponse] = await Promise.all([
        fetch(`${API_BASE_URL}${API_ENDPOINTS.EXPENSES}`),
        fetch(`${API_BASE_URL}${API_ENDPOINTS.CATEGORIES}`),
        fetch(`${API_BASE_URL}${API_ENDPOINTS.SUB_CATEGORIES}`)
      ]);

      if (!expensesResponse.ok || !categoriesResponse.ok || !subCategoriesResponse.ok) {
        throw new Error('Failed to fetch data');
      }

      const [expensesData, categoriesData, subCategoriesData] = await Promise.all([
        expensesResponse.json(),
        categoriesResponse.json(),
        subCategoriesResponse.json()
      ]);

      setExpenses(expensesData);
      setCategories(categoriesData);
      setSubCategories(subCategoriesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    expenses,
    categories,
    subCategories,
    loading,
    error,
    refetchData: fetchData
  };
};
