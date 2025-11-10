import { useState, useCallback } from 'react';
import { ExpenseFormData } from '../types';
import { expenseService } from '../services';

interface UseExpenseFormReturn {
  formData: ExpenseFormData;
  isLoading: boolean;
  message: string;
  setMessage: (message: string) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
  updateFormField: (field: keyof ExpenseFormData, value: any) => void;
}

const initialFormData: ExpenseFormData = {
  amount: 0,
  date: new Date().toISOString().split('T')[0],
  description: "",
  categoryId: "",
  subCategoryId: "",
  attachment: null,
  location: ""
};

export const useExpenseForm = (): UseExpenseFormReturn => {
  const [formData, setFormData] = useState<ExpenseFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>("");

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    if (type === 'file') {
      const fileInput = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: fileInput.files?.[0] || null
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? parseFloat(value) || 0 : value
      }));
    }
  }, []);

  const updateFormField = useCallback((field: keyof ExpenseFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const validateForm = useCallback((): string | null => {
    if (!formData.amount || formData.amount <= 0) {
      return 'Please enter a valid amount';
    }
    if (!formData.description.trim()) {
      return 'Please enter a description';
    }
    if (!formData.categoryId) {
      return 'Please select a category';
    }
    if (!formData.subCategoryId) {
      return 'Please select a sub category';
    }
    return null;
  }, [formData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setMessage(validationError);
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      await expenseService.addExpense(formData);
      setMessage('Expense added successfully!');
      setFormData(initialFormData);
    } catch (error) {
      console.error('Error adding expense:', error);
      setMessage('Error adding expense. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateForm]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setMessage('');
  }, []);

  return {
    formData,
    isLoading,
    message,
    setMessage,
    handleInputChange,
    handleSubmit,
    resetForm,
    updateFormField
  };
};
