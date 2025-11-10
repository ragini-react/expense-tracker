import React from 'react';
import { Category, SubCategory } from '../types';

interface CategorySelectorProps {
  label: string;
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  items: Category[] | SubCategory[];
  placeholder: string;
  required?: boolean;
  onAdd: () => void;
  onDelete: () => void;
  canDelete: boolean;
  deleteTitle: string;
}

const CategorySelector: React.FC<CategorySelectorProps> = React.memo(({
  label,
  id,
  name,
  value,
  onChange,
  items,
  placeholder,
  required = false,
  onAdd,
  onDelete,
  canDelete,
  deleteTitle
}) => {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="category-dropdown-container">
        <select
          style={{ padding: '10px' }}
          name={name}
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          className="category-select"
        >
          <option value="">{placeholder}</option>
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="add-category-icon-btn"
          onClick={onAdd}
          title={`Add New ${label}`}
        >
          +
        </button>
        <button
          type="button"
          className="delete-category-icon-btn"
          onClick={onDelete}
          title={deleteTitle}
          disabled={!canDelete}
        >
          <span className="material-symbols-outlined">delete</span>
        </button>
      </div>
    </div>
  );
});

CategorySelector.displayName = 'CategorySelector';

export default CategorySelector;
