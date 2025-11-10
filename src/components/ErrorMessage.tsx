import React from 'react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-icon">
        <span className="material-symbols-outlined">error</span>
      </div>
      <h3>Something went wrong</h3>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-button">
          <span className="material-symbols-outlined">refresh</span>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
