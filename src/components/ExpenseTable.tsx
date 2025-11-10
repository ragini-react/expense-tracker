import React from 'react';
import { Expense, Category, SubCategory } from '../types';
import { formatDateToDDMMYYYY } from '../helper';
import FilterDropdown from './FilterDropdown';

interface ExpenseTableProps {
  expenses: Expense[];
  categories: Category[];
  subCategories: SubCategory[];
  getCategoryById: (categoryId: string) => string;
  getSubCategoryById: (subCategoryId: string) => string;
  onCategoryChange: (e: React.ChangeEvent<HTMLInputElement>, categoryId: string) => void;
  onSubCategoryChange: (e: React.ChangeEvent<HTMLInputElement>, subCategoryId: string) => void;
}

const ExpenseRow: React.FC<{
  expense: Expense;
  getCategoryById: (categoryId: string) => string;
  getSubCategoryById: (subCategoryId: string) => string;
}> = React.memo(({ expense, getCategoryById, getSubCategoryById }) => (
  <tr>
    <td><strong>{expense.amount}</strong></td>
    <td>{expense.date}</td>
    <td>{expense.description}</td>
    <td>{getCategoryById(expense.categoryId)}</td>
    <td>{getSubCategoryById(expense.subCategoryId)}</td>
    <td>{expense.attachment}</td>
    <td>{expense.location}</td>
    <td>{formatDateToDDMMYYYY(new Date(expense.createdAt))}</td>
    <td>{formatDateToDDMMYYYY(new Date(expense.updatedAt))}</td>
    <td>{JSON.stringify(expense.isUpdated)}</td>
  </tr>
));

ExpenseRow.displayName = 'ExpenseRow';

const ExpenseTable: React.FC<ExpenseTableProps> = React.memo(({
  expenses,
  categories,
  subCategories,
  getCategoryById,
  getSubCategoryById,
  onCategoryChange,
  onSubCategoryChange
}) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Amount</th>
          <th>Date</th>
          <th>Description</th>
          <FilterDropdown
            title="Category"
            items={categories}
            onItemChange={onCategoryChange}
          />
          <FilterDropdown
            title="SubCategory"
            items={subCategories}
            onItemChange={onSubCategoryChange}
          />
          <th>Attachment</th>
          <th>Location</th>
          <th>Created At</th>
          <th>Updated At</th>
          <th>Is Updated</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          <ExpenseRow
            key={expense.id}
            expense={expense}
            getCategoryById={getCategoryById}
            getSubCategoryById={getSubCategoryById}
          />
        ))}
      </tbody>
    </table>
  );
});

ExpenseTable.displayName = 'ExpenseTable';

export default ExpenseTable;
