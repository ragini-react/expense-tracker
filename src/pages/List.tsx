import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useExpenseData } from '../hooks/useExpenseData';
import { useExpenseFilters } from '../hooks/useExpenseFilters';
import SearchHeader from '../components/SearchHeader';
import DailyTotalsSection from '../components/DailyTotalsSection';
import ExpenseTable from '../components/ExpenseTable';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const List: React.FC = () => {
    const navigate = useNavigate();
    
    // Custom hooks for data management
    const { 
        expenses, 
        categories, 
        subCategories, 
        loading, 
        error, 
        refetchData 
    } = useExpenseData();

    const {
        filteredExpenses,
        searchTerm,
        setSearchTerm,
        handleCategoryChange,
        handleSubCategoryChange,
        getCategoryById,
        getSubCategoryById,
        dailyTotals,
        grandTotal
    } = useExpenseFilters({ expenses, categories, subCategories });

    // Memoized event handlers
    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    }, [setSearchTerm]);

    const handleGoHome = useCallback(() => {
        navigate('/');
    }, [navigate]);

    // Handle loading state
    if (loading) {
        return <LoadingSpinner message="Loading expenses..." />;
    }

    // Handle error state
    if (error) {
        return <ErrorMessage message={error} onRetry={refetchData} />;
    }

    return (
        <div className="list">
            <SearchHeader
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                onGoHome={handleGoHome}
            />

            <DailyTotalsSection
                dailyTotals={dailyTotals}
                grandTotal={grandTotal}
            />

            <ExpenseTable
                expenses={filteredExpenses}
                categories={categories}
                subCategories={subCategories}
                getCategoryById={getCategoryById}
                getSubCategoryById={getSubCategoryById}
                onCategoryChange={handleCategoryChange}
                onSubCategoryChange={handleSubCategoryChange}
            />
        </div>
    );
};

export default List;