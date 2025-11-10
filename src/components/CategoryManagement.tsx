import React from 'react';
import { Category, SubCategory } from '../types';
import CategorySelector from './CategorySelector';
import AddCategoryInput from './AddCategoryInput';

interface CategoryManagementProps {
  // Category props
  categories: Category[];
  categoryValue: string;
  onCategoryChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  showCategoryInput: boolean;
  newCategoryName: string;
  onNewCategoryNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddCategory: () => void;
  onCancelAddCategory: () => void;
  onShowCategoryInput: () => void;
  onDeleteCategory: () => void;
  isAddingCategory: boolean;
  
  // SubCategory props
  subCategories: SubCategory[];
  subCategoryValue: string;
  onSubCategoryChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  showSubCategoryInput: boolean;
  newSubCategoryName: string;
  onNewSubCategoryNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddSubCategory: () => void;
  onCancelAddSubCategory: () => void;
  onShowSubCategoryInput: () => void;
  onDeleteSubCategory: () => void;
  isAddingSubCategory: boolean;
}

const CategoryManagement: React.FC<CategoryManagementProps> = React.memo(({
  // Category props
  categories,
  categoryValue,
  onCategoryChange,
  showCategoryInput,
  newCategoryName,
  onNewCategoryNameChange,
  onAddCategory,
  onCancelAddCategory,
  onShowCategoryInput,
  onDeleteCategory,
  isAddingCategory,
  
  // SubCategory props
  subCategories,
  subCategoryValue,
  onSubCategoryChange,
  showSubCategoryInput,
  newSubCategoryName,
  onNewSubCategoryNameChange,
  onAddSubCategory,
  onCancelAddSubCategory,
  onShowSubCategoryInput,
  onDeleteSubCategory,
  isAddingSubCategory
}) => {
  return (
    <>
      {/* Category Section */}
      <div>
        {!showCategoryInput ? (
          <CategorySelector
            label="Category"
            id="categoryId"
            name="categoryId"
            value={categoryValue}
            onChange={onCategoryChange}
            items={categories}
            placeholder="Select Category"
            required
            onAdd={onShowCategoryInput}
            onDelete={onDeleteCategory}
            canDelete={!!categoryValue}
            deleteTitle="Delete Selected Category"
          />
        ) : (
          <>
            <label htmlFor="categoryId">Category</label>
            <div className="category-dropdown-container">
              <AddCategoryInput
                value={newCategoryName}
                onChange={onNewCategoryNameChange}
                onSave={onAddCategory}
                onCancel={onCancelAddCategory}
                placeholder="Enter category name"
                isLoading={isAddingCategory}
              />
            </div>
          </>
        )}
      </div>

      {/* SubCategory Section */}
      <div>
        {!showSubCategoryInput ? (
          <CategorySelector
            label="Sub Category"
            id="subCategoryId"
            name="subCategoryId"
            value={subCategoryValue}
            onChange={onSubCategoryChange}
            items={subCategories}
            placeholder="Select Sub Category"
            required
            onAdd={onShowSubCategoryInput}
            onDelete={onDeleteSubCategory}
            canDelete={!!subCategoryValue}
            deleteTitle="Delete Selected Sub Category"
          />
        ) : (
          <>
            <label htmlFor="subCategoryId">Sub Category</label>
            <div className="category-dropdown-container">
              <AddCategoryInput
                value={newSubCategoryName}
                onChange={onNewSubCategoryNameChange}
                onSave={onAddSubCategory}
                onCancel={onCancelAddSubCategory}
                placeholder="Enter subcategory name"
                isLoading={isAddingSubCategory}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
});

CategoryManagement.displayName = 'CategoryManagement';

export default CategoryManagement;
