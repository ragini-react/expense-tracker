import React from 'react';

interface FilterItem {
  id: string;
  name: string;
}

interface FilterDropdownProps {
  title: string;
  items: FilterItem[];
  onItemChange: (e: React.ChangeEvent<HTMLInputElement>, itemId: string) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = React.memo(({ 
  title, 
  items, 
  onItemChange 
}) => {
  return (
    <th className="dropdown">
      {title}{' '}
      <span role="button" className="dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
        <span className="material-symbols-outlined text-center">
          filter_alt
        </span>
      </span>
      <ul className="dropdown-menu">
        {items.map((item) => (
          <li key={item.id} className="dropdown-item d-flex aling-items-center gap-2">
            <input 
              type="checkbox" 
              onChange={(e) => onItemChange(e, item.id)} 
            />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </th>
  );
});

FilterDropdown.displayName = 'FilterDropdown';

export default FilterDropdown;
