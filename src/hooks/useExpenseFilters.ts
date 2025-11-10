import { useState, useMemo, useCallback } from 'react';
import { Expense, Category, SubCategory } from '../types';
import { formatDateToDDMMYYYY } from '../helper';

interface UseExpenseFiltersProps {
  expenses: Expense[];
  categories: Category[];
  subCategories: SubCategory[];
}

interface UseExpenseFiltersReturn {
  filteredExpenses: Expense[];
  searchTerm: string;
  categoryFilter: string[];
  subCategoryFilter: string[];
  setSearchTerm: (term: string) => void;
  handleCategoryChange: (e: React.ChangeEvent<HTMLInputElement>, categoryId: string) => void;
  handleSubCategoryChange: (e: React.ChangeEvent<HTMLInputElement>, subCategoryId: string) => void;
  getCategoryById: (categoryId: string) => string;
  getSubCategoryById: (subCategoryId: string) => string;
  dailyTotals: Array<{ date: string; total: number; count: number; expenses: Expense[] }>;
  grandTotal: number;
}

export const useExpenseFilters = ({ 
  expenses, 
  categories, 
  subCategories 
}: UseExpenseFiltersProps): UseExpenseFiltersReturn => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [subCategoryFilter, setSubCategoryFilter] = useState<string[]>([]);

  // Memoized lookup functions
  const getCategoryById = useCallback((categoryId: string): string => {
    return categories.find(category => category.id === categoryId)?.name || "";
  }, [categories]);

  const getSubCategoryById = useCallback((subCategoryId: string): string => {
    return subCategories.find(subCategory => subCategory.id === subCategoryId)?.name || "";
  }, [subCategories]);

  // Filter handlers
  const handleCategoryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, categoryId: string) => {
    if (e.target.checked) {
      setCategoryFilter(prev => [...prev, categoryId]);
    } else {
      setCategoryFilter(prev => prev.filter(id => id !== categoryId));
    }
  }, []);

  const handleSubCategoryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, subCategoryId: string) => {
    if (e.target.checked) {
      setSubCategoryFilter(prev => [...prev, subCategoryId]);
    } else {
      setSubCategoryFilter(prev => prev.filter(id => id !== subCategoryId));
    }
  }, []);

  // Memoized filtered expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const matchesCategory = categoryFilter.length === 0 || categoryFilter.includes(expense.categoryId);
      const matchesSubCategory = subCategoryFilter.length === 0 || subCategoryFilter.includes(expense.subCategoryId);

      if (searchTerm === "") {
        return matchesCategory && matchesSubCategory;
      }

      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        expense.description.toLowerCase().includes(searchLower) ||
        expense.amount.toString().includes(searchTerm) ||
        expense.location.toLowerCase().includes(searchLower) ||
        expense.date.includes(searchTerm) ||
        formatDateToDDMMYYYY(new Date(expense.createdAt)).includes(searchTerm) ||
        formatDateToDDMMYYYY(new Date(expense.updatedAt)).includes(searchTerm) ||
        getCategoryById(expense.categoryId).toLowerCase().includes(searchLower) ||
        getSubCategoryById(expense.subCategoryId).toLowerCase().includes(searchLower) ||
        (expense.attachment && expense.attachment.toLowerCase().includes(searchLower));

      return matchesCategory && matchesSubCategory && matchesSearch;
    });
  }, [expenses, categoryFilter, subCategoryFilter, searchTerm, getCategoryById, getSubCategoryById]);

  // Memoized daily totals calculation
  const dailyTotals = useMemo(() => {
    const totalsMap = filteredExpenses.reduce((acc, expense) => {
      const date = expense.date;
      if (!acc[date]) {
        acc[date] = {
          date: date,
          total: 0,
          count: 0,
          expenses: []
        };
      }
      acc[date].total += expense.amount;
      acc[date].count += 1;
      acc[date].expenses.push(expense);
      return acc;
    }, {} as Record<string, { date: string; total: number; count: number; expenses: Expense[] }>);

    // Sort by date (newest first)
    return Object.values(totalsMap).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [filteredExpenses]);

  // Memoized grand total
  const grandTotal = useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);

  return {
    filteredExpenses,
    searchTerm,
    categoryFilter,
    subCategoryFilter,
    setSearchTerm,
    handleCategoryChange,
    handleSubCategoryChange,
    getCategoryById,
    getSubCategoryById,
    dailyTotals,
    grandTotal
  };
};
