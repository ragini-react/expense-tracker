import { useState, useEffect, useCallback } from 'react';
import { Category, SubCategory } from '../types';
import { expenseService } from '../services';

interface DeleteConfirmation {
  type: 'category' | 'subcategory';
  id: string;
  name: string;
}

interface UseCategoryManagementReturn {
  categories: Category[];
  subCategories: SubCategory[];
  deleteConfirmation: DeleteConfirmation | null;
  setDeleteConfirmation: (confirmation: DeleteConfirmation | null) => void;
  loadCategories: () => Promise<void>;
  loadSubCategories: () => Promise<void>;
  handleDeleteCategory: (categoryId: string) => Promise<void>;
  handleDeleteSubCategory: (subCategoryId: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export const useCategoryManagement = (
  onMessage: (message: string) => void,
  onCategoryDeleted?: (categoryId: string) => void,
  onSubCategoryDeleted?: (subCategoryId: string) => void
): UseCategoryManagementReturn => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = useCallback(async () => {
    try {
      setError(null);
      const data = await expenseService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      const errorMessage = 'Error loading categories';
      setError(errorMessage);
      onMessage(errorMessage);
    }
  }, [onMessage]);

  const loadSubCategories = useCallback(async () => {
    try {
      setError(null);
      const data = await expenseService.getSubCategories();
      setSubCategories(data);
    } catch (error) {
      console.error('Error loading sub categories:', error);
      const errorMessage = 'Error loading sub categories';
      setError(errorMessage);
      onMessage(errorMessage);
    }
  }, [onMessage]);

  const handleDeleteCategory = useCallback(async (categoryId: string) => {
    try {
      await expenseService.deleteCategory(categoryId);
      setCategories(prev => prev.filter(cat => cat.id !== categoryId));
      setDeleteConfirmation(null);
      onMessage('Category deleted successfully!');
      onCategoryDeleted?.(categoryId);
    } catch (error) {
      console.error('Error deleting category:', error);
      onMessage('Error deleting category. Please try again.');
    }
  }, [onMessage, onCategoryDeleted]);

  const handleDeleteSubCategory = useCallback(async (subCategoryId: string) => {
    try {
      await expenseService.deleteSubCategory(subCategoryId);
      setSubCategories(prev => prev.filter(subCat => subCat.id !== subCategoryId));
      setDeleteConfirmation(null);
      onMessage('Subcategory deleted successfully!');
      onSubCategoryDeleted?.(subCategoryId);
    } catch (error) {
      console.error('Error deleting subcategory:', error);
      onMessage('Error deleting subcategory. Please try again.');
    }
  }, [onMessage, onSubCategoryDeleted]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([loadCategories(), loadSubCategories()]);
      setLoading(false);
    };
    loadData();
  }, [loadCategories, loadSubCategories]);

  return {
    categories,
    subCategories,
    deleteConfirmation,
    setDeleteConfirmation,
    loadCategories,
    loadSubCategories,
    handleDeleteCategory,
    handleDeleteSubCategory,
    loading,
    error
  };
};
