import { useState, useCallback } from 'react';
import { Category, SubCategory } from '../types';
import { expenseService } from '../services';

interface UseAddCategoryReturn {
  newCategoryName: string;
  setNewCategoryName: (name: string) => void;
  isAddingCategory: boolean;
  showCategoryInput: boolean;
  setShowCategoryInput: (show: boolean) => void;
  handleAddCategory: () => Promise<void>;
  cancelAddCategory: () => void;
}

interface UseAddSubCategoryReturn {
  newSubCategoryName: string;
  setNewSubCategoryName: (name: string) => void;
  isAddingSubCategory: boolean;
  showSubCategoryInput: boolean;
  setShowSubCategoryInput: (show: boolean) => void;
  handleAddSubCategory: () => Promise<void>;
  cancelAddSubCategory: () => void;
}

export const useAddCategory = (
  categories: Category[],
  onCategoryAdded: (category: Category) => void,
  onMessage: (message: string) => void
): UseAddCategoryReturn => {
  const [newCategoryName, setNewCategoryName] = useState<string>("");
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [showCategoryInput, setShowCategoryInput] = useState(false);

  const handleAddCategory = useCallback(async () => {
    if (!newCategoryName.trim()) {
      onMessage('Please enter a category name');
      return;
    }

    const existingCategory = categories.find(cat =>
      cat.name.toLowerCase() === newCategoryName.trim().toLowerCase()
    );

    if (existingCategory) {
      onMessage('Category already exists');
      return;
    }

    setIsAddingCategory(true);
    onMessage('');

    try {
      const newCategory = await expenseService.addCategory(newCategoryName);
      onCategoryAdded(newCategory);
      setNewCategoryName('');
      setShowCategoryInput(false);
      onMessage('Category added successfully!');
    } catch (error) {
      console.error('Error adding category:', error);
      onMessage('Error adding category. Please try again.');
    } finally {
      setIsAddingCategory(false);
    }
  }, [newCategoryName, categories, onCategoryAdded, onMessage]);

  const cancelAddCategory = useCallback(() => {
    setShowCategoryInput(false);
    setNewCategoryName('');
  }, []);

  return {
    newCategoryName,
    setNewCategoryName,
    isAddingCategory,
    showCategoryInput,
    setShowCategoryInput,
    handleAddCategory,
    cancelAddCategory
  };
};

export const useAddSubCategory = (
  subCategories: SubCategory[],
  onSubCategoryAdded: (subCategory: SubCategory) => void,
  onMessage: (message: string) => void
): UseAddSubCategoryReturn => {
  const [newSubCategoryName, setNewSubCategoryName] = useState<string>("");
  const [isAddingSubCategory, setIsAddingSubCategory] = useState(false);
  const [showSubCategoryInput, setShowSubCategoryInput] = useState(false);

  const handleAddSubCategory = useCallback(async () => {
    if (!newSubCategoryName.trim()) {
      onMessage('Please enter a subcategory name');
      return;
    }

    const existingSubCategory = subCategories.find(subCat =>
      subCat.name.toLowerCase() === newSubCategoryName.trim().toLowerCase()
    );

    if (existingSubCategory) {
      onMessage('Subcategory already exists');
      return;
    }

    setIsAddingSubCategory(true);
    onMessage('');

    try {
      const newSubCategory = await expenseService.addSubCategory(newSubCategoryName);
      onSubCategoryAdded(newSubCategory);
      setNewSubCategoryName('');
      setShowSubCategoryInput(false);
      onMessage('Subcategory added successfully!');
    } catch (error) {
      console.error('Error adding subcategory:', error);
      onMessage('Error adding subcategory. Please try again.');
    } finally {
      setIsAddingSubCategory(false);
    }
  }, [newSubCategoryName, subCategories, onSubCategoryAdded, onMessage]);

  const cancelAddSubCategory = useCallback(() => {
    setShowSubCategoryInput(false);
    setNewSubCategoryName('');
  }, []);

  return {
    newSubCategoryName,
    setNewSubCategoryName,
    isAddingSubCategory,
    showSubCategoryInput,
    setShowSubCategoryInput,
    handleAddSubCategory,
    cancelAddSubCategory
  };
};
