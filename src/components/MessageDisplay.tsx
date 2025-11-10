import React from 'react';

interface MessageDisplayProps {
  message: string;
}

const MessageDisplay: React.FC<MessageDisplayProps> = React.memo(({ message }) => {
  if (!message) return null;

  const isError = message.includes('Error');
  
  return (
    <div className={`message ${isError ? 'error' : 'success'}`}>
      {message}
    </div>
  );
});

MessageDisplay.displayName = 'MessageDisplay';

export default MessageDisplay;
