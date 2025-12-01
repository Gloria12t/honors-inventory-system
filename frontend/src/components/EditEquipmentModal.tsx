import React, { useState, useEffect } from 'react';
import type { Equipment, UpdateEquipmentDTO } from '../types';

interface EditEquipmentModalProps {
  isOpen: boolean;
  equipment: Equipment | null;
  onClose: () => void;
  onSubmit: (id: number, data: UpdateEquipmentDTO) => void;
}

const EditEquipmentModal: React.FC<EditEquipmentModalProps> = ({
  isOpen,
  equipment,
  onClose,
  onSubmit,
}) => {
  const [model, setModel] = useState('');
  const [equipmentType, setEquipmentType] = useState('');

  useEffect(() => {
    if (equipment) {
      setModel(equipment.model);
      setEquipmentType(equipment.equipment_type);
    }
  }, [equipment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!equipment || !model.trim() || !equipmentType.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit(equipment.id, {
      model: model.trim(),
      equipment_type: equipmentType.trim(),
    });
  };

  if (!isOpen || !equipment) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Equipment</h2>
          <button className="modal-close" onClick={onClose}>✖</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="model">Model Name *</label>
            <input
              id="model"
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="equipmentType">Equipment Type *</label>
            <input
              id="equipmentType"
              type="text"
              value={equipmentType}
              onChange={(e) => setEquipmentType(e.target.value)}
              required
            />
          </div>

          <div className="form-info">
            <p><strong>Current Location:</strong></p>
            <p>{equipment.room_name} ({equipment.building_type})</p>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEquipmentModal;