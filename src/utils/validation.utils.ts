import { VALIDATION, FILE_UPLOAD } from '../constants/app.constants';
import { ExpenseFormData } from '../types/expense.types';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateAmount = (amount: number): ValidationError | null => {
  if (isNaN(amount) || amount <= 0) {
    return { field: 'amount', message: 'Amount must be a positive number' };
  }
  
  if (amount < VALIDATION.AMOUNT.MIN) {
    return { field: 'amount', message: `Amount must be at least ${VALIDATION.AMOUNT.MIN}` };
  }
  
  if (amount > VALIDATION.AMOUNT.MAX) {
    return { field: 'amount', message: `Amount cannot exceed ${VALIDATION.AMOUNT.MAX}` };
  }
  
  return null;
};

export const validateDescription = (description: string): ValidationError | null => {
  if (!description || description.trim().length === 0) {
    return { field: 'description', message: 'Description is required' };
  }
  
  if (description.trim().length < VALIDATION.DESCRIPTION.MIN_LENGTH) {
    return { field: 'description', message: `Description must be at least ${VALIDATION.DESCRIPTION.MIN_LENGTH} characters` };
  }
  
  if (description.length > VALIDATION.DESCRIPTION.MAX_LENGTH) {
    return { field: 'description', message: `Description cannot exceed ${VALIDATION.DESCRIPTION.MAX_LENGTH} characters` };
  }
  
  return null;
};

export const validateDate = (date: string): ValidationError | null => {
  if (!date) {
    return { field: 'date', message: 'Date is required' };
  }
  
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return { field: 'date', message: 'Invalid date format' };
  }
  
  const today = new Date();
  if (dateObj > today) {
    return { field: 'date', message: 'Date cannot be in the future' };
  }
  
  return null;
};

export const validateCategory = (categoryId: string): ValidationError | null => {
  if (!categoryId || categoryId.trim() === '') {
    return { field: 'categoryId', message: 'Please select a category' };
  }
  
  return null;
};

export const validateSubCategory = (subCategoryId: string): ValidationError | null => {
  if (!subCategoryId || subCategoryId.trim() === '') {
    return { field: 'subCategoryId', message: 'Please select a sub-category' };
  }
  
  return null;
};

export const validateLocation = (location: string): ValidationError | null => {
  if (location && location.length > VALIDATION.LOCATION.MAX_LENGTH) {
    return { field: 'location', message: `Location cannot exceed ${VALIDATION.LOCATION.MAX_LENGTH} characters` };
  }
  
  return null;
};

export const validateFile = (file: File): ValidationError | null => {
  if (file.size > FILE_UPLOAD.MAX_SIZE) {
    return { field: 'attachment', message: `File size cannot exceed ${FILE_UPLOAD.MAX_SIZE / (1024 * 1024)}MB` };
  }
  
  if (!FILE_UPLOAD.ALLOWED_TYPES.includes(file.type as any)) {
    return { field: 'attachment', message: 'Invalid file type. Only images and PDFs are allowed' };
  }
  
  return null;
};

export const validateExpenseForm = (formData: ExpenseFormData): ValidationError[] => {
  const errors: ValidationError[] = [];
  
  const amountError = validateAmount(formData.amount);
  if (amountError) errors.push(amountError);
  
  const descriptionError = validateDescription(formData.description);
  if (descriptionError) errors.push(descriptionError);
  
  const dateError = validateDate(formData.date);
  if (dateError) errors.push(dateError);
  
  const categoryError = validateCategory(formData.categoryId);
  if (categoryError) errors.push(categoryError);
  
  const subCategoryError = validateSubCategory(formData.subCategoryId);
  if (subCategoryError) errors.push(subCategoryError);
  
  const locationError = validateLocation(formData.location);
  if (locationError) errors.push(locationError);
  
  return errors;
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};
