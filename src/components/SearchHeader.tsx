import React from 'react';

interface SearchHeaderProps {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGoHome: () => void;
}

const SearchHeader: React.FC<SearchHeaderProps> = React.memo(({ 
  searchTerm, 
  onSearchChange, 
  onGoHome 
}) => {
  return (
    <div className="list-header">
      <button onClick={onGoHome} className="home-button">
        <span className="material-symbols-outlined">
          home
        </span>
        <span className="home-text">Home</span>
      </button>
      <div className="search-container">
        <input
          type="text"
          placeholder="Searching..."
          value={searchTerm}
          onChange={onSearchChange}
          className="search-input"
        />
        <span className="material-symbols-outlined search-icon">
          search
        </span>
      </div>
    </div>
  );
});

SearchHeader.displayName = 'SearchHeader';

export default SearchHeader;
