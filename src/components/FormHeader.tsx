import React from 'react';

interface FormHeaderProps {
  title: string;
  onViewList: () => void;
}

const FormHeader: React.FC<FormHeaderProps> = React.memo(({ title, onViewList }) => {
  return (
    <div className="form-header">
      <h1>{title}</h1>
      <button onClick={onViewList} className="view-list-button">
        <span className="material-symbols-outlined">
          list
        </span>
        <span className="button-text">View List</span>
      </button>
    </div>
  );
});

FormHeader.displayName = 'FormHeader';

export default FormHeader;
