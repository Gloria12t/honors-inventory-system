import React from 'react';
import type { Equipment } from '../types';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  equipment: Equipment | null;
  onClose: () => void;
  onConfirm: (id: number) => void;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  equipment,
  onClose,
  onConfirm,
}) => {
  const handleConfirm = () => {
    if (equipment) {
      onConfirm(equipment.id);
    }
  };

  if (!isOpen || !equipment) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Delete Equipment?</h2>
          <button className="modal-close" onClick={onClose}>✖</button>
        </div>
        
        <div className="modal-body">
          <p>Are you sure you want to delete:</p>
          <div className="delete-info">
            <p><strong>{equipment.model}</strong> ({equipment.equipment_type})</p>
            <p>Location: {equipment.room_name}</p>
          </div>
          <p className="warning-text">This action cannot be undone.</p>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button onClick={handleConfirm} className="btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;