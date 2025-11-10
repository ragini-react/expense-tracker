import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Category, SubCategory } from "../types";
import { useExpenseForm } from "../hooks/useExpenseForm";
import { useCategoryManagement } from "../hooks/useCategoryManagement";
import { useAddCategory, useAddSubCategory } from "../hooks/useAddCategory";
import FormHeader from "../components/FormHeader";
import MessageDisplay from "../components/MessageDisplay";
import FormField from "../components/FormField";
import CategoryManagement from "../components/CategoryManagement";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const EntryForm: React.FC = () => {
    const navigate = useNavigate();
    
    // Form management hook
    const {
        formData,
        isLoading,
        message,
        setMessage,
        handleInputChange,
        handleSubmit,
        updateFormField
    } = useExpenseForm();

    // Category management hooks
    const {
        categories,
        subCategories,
        deleteConfirmation,
        setDeleteConfirmation,
        handleDeleteCategory,
        handleDeleteSubCategory,
        loading: categoryLoading,
        error: categoryError
    } = useCategoryManagement(
        setMessage,
        (categoryId) => {
            if (formData.categoryId === categoryId) {
                updateFormField('categoryId', '');
            }
        },
        (subCategoryId) => {
            if (formData.subCategoryId === subCategoryId) {
                updateFormField('subCategoryId', '');
            }
        }
    );

    // Add category hooks
    const categoryHook = useAddCategory(
        categories,
        (newCategory: Category) => {
            updateFormField('categoryId', newCategory.id);
        },
        setMessage
    );

    const subCategoryHook = useAddSubCategory(
        subCategories,
        (newSubCategory: SubCategory) => {
            updateFormField('subCategoryId', newSubCategory.id);
        },
        setMessage
    );

    // Event handlers
    const handleGoToList = useCallback(() => {
        navigate('/list');
    }, [navigate]);

    const handleCategoryChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        handleInputChange(e);
    }, [handleInputChange]);

    const handleSubCategoryChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        handleInputChange(e);
    }, [handleInputChange]);

    const handleDeleteCategoryClick = useCallback(() => {
        if (formData.categoryId) {
            const categoryToDelete = categories.find(cat => cat.id === formData.categoryId);
            if (categoryToDelete) {
                setDeleteConfirmation({ 
                    type: 'category', 
                    id: categoryToDelete.id, 
                    name: categoryToDelete.name 
                });
            }
        } else {
            setMessage('Please select a category to delete');
        }
    }, [formData.categoryId, categories, setDeleteConfirmation, setMessage]);

    const handleDeleteSubCategoryClick = useCallback(() => {
        if (formData.subCategoryId) {
            const subCategoryToDelete = subCategories.find(subCat => subCat.id === formData.subCategoryId);
            if (subCategoryToDelete) {
                setDeleteConfirmation({ 
                    type: 'subcategory', 
                    id: subCategoryToDelete.id, 
                    name: subCategoryToDelete.name 
                });
            }
        } else {
            setMessage('Please select a subcategory to delete');
        }
    }, [formData.subCategoryId, subCategories, setDeleteConfirmation, setMessage]);

    const handleDeleteConfirm = useCallback(() => {
        if (deleteConfirmation) {
            if (deleteConfirmation.type === 'category') {
                handleDeleteCategory(deleteConfirmation.id);
            } else {
                handleDeleteSubCategory(deleteConfirmation.id);
            }
        }
    }, [deleteConfirmation, handleDeleteCategory, handleDeleteSubCategory]);

    // Loading state
    if (categoryLoading) {
        return <LoadingSpinner message="Loading categories..." />;
    }

    // Error state
    if (categoryError) {
        return <ErrorMessage message={categoryError} />;
    }

    return (
        <div className="entry-form">
            <FormHeader 
                title="Add Expenses" 
                onViewList={handleGoToList} 
            />

            <MessageDisplay message={message} />

            <form onSubmit={handleSubmit}>
                <FormField
                    label="Amount"
                    id="amount"
                    name="amount"
                    type="number"
                    value={formData.amount}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    required
                />

                <FormField
                    label="Date"
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                />

                <FormField
                    label="Description"
                    id="description"
                    name="description"
                    type="text"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                />

                <CategoryManagement
                    // Category props
                    categories={categories}
                    categoryValue={formData.categoryId}
                    onCategoryChange={handleCategoryChange}
                    showCategoryInput={categoryHook.showCategoryInput}
                    newCategoryName={categoryHook.newCategoryName}
                    onNewCategoryNameChange={(e) => categoryHook.setNewCategoryName(e.target.value)}
                    onAddCategory={categoryHook.handleAddCategory}
                    onCancelAddCategory={categoryHook.cancelAddCategory}
                    onShowCategoryInput={() => categoryHook.setShowCategoryInput(true)}
                    onDeleteCategory={handleDeleteCategoryClick}
                    isAddingCategory={categoryHook.isAddingCategory}
                    
                    // SubCategory props
                    subCategories={subCategories}
                    subCategoryValue={formData.subCategoryId}
                    onSubCategoryChange={handleSubCategoryChange}
                    showSubCategoryInput={subCategoryHook.showSubCategoryInput}
                    newSubCategoryName={subCategoryHook.newSubCategoryName}
                    onNewSubCategoryNameChange={(e) => subCategoryHook.setNewSubCategoryName(e.target.value)}
                    onAddSubCategory={subCategoryHook.handleAddSubCategory}
                    onCancelAddSubCategory={subCategoryHook.cancelAddSubCategory}
                    onShowSubCategoryInput={() => subCategoryHook.setShowSubCategoryInput(true)}
                    onDeleteSubCategory={handleDeleteSubCategoryClick}
                    isAddingSubCategory={subCategoryHook.isAddingSubCategory}
                />

                <FormField
                    label="Attachment"
                    id="attachment"
                    name="attachment"
                    type="file"
                    onChange={handleInputChange}
                />

                <FormField
                    label="Location"
                    id="location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleInputChange}
                />

                <div className="full-width">
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Adding...' : 'Add Expense'}
                    </button>
                </div>
            </form>

            {deleteConfirmation && (
                <DeleteConfirmationModal
                    deleteConfirmation={deleteConfirmation}
                    onCancel={() => setDeleteConfirmation(null)}
                    onConfirm={handleDeleteConfirm}
                />
            )}
        </div>
    );
};

export default EntryForm;