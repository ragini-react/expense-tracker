import React from 'react';

interface DeleteConfirmation {
  type: 'category' | 'subcategory';
  id: string;
  name: string;
}

interface DeleteConfirmationModalProps {
  deleteConfirmation: DeleteConfirmation;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = React.memo(({
  deleteConfirmation,
  onCancel,
  onConfirm
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Confirm Delete</h3>
        <p>
          Are you sure you want to delete the {deleteConfirmation.type} "{deleteConfirmation.name}"?
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
});

DeleteConfirmationModal.displayName = 'DeleteConfirmationModal';

export default DeleteConfirmationModal;
