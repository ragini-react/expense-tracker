import React from 'react';

interface AddCategoryInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: () => void;
  onCancel: () => void;
  placeholder: string;
  isLoading: boolean;
}

const AddCategoryInput: React.FC<AddCategoryInputProps> = React.memo(({
  value,
  onChange,
  onSave,
  onCancel,
  placeholder,
  isLoading
}) => {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="inline-category-input">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onKeyPress={handleKeyPress}
        autoFocus
        className="new-category-input"
      />
      <button
        type="button"
        className="save-category-btn"
        onClick={onSave}
        disabled={isLoading}
        title="Save"
      >
        {isLoading ? '...' : '✓'}
      </button>
      <button
        type="button"
        className="cancel-category-btn"
        onClick={onCancel}
        title="Cancel"
      >
        ✕
      </button>
    </div>
  );
});

AddCategoryInput.displayName = 'AddCategoryInput';

export default AddCategoryInput;
