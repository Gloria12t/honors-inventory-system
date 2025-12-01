import React, { useState } from 'react';
import type { CreateEquipmentDTO } from '../types';

interface AddEquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateEquipmentDTO) => void;
}

const AddEquipmentModal: React.FC<AddEquipmentModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [model, setModel] = useState('');
  const [equipmentType, setEquipmentType] = useState('');
  const [roomName, setRoomName] = useState('HON Warehouse');
  const [buildingType, setBuildingType] = useState<'Classroom' | 'Office' | 'Warehouse'>('Warehouse');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!model.trim() || !equipmentType.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit({
      model: model.trim(),
      equipment_type: equipmentType.trim(),
      room_name: roomName.trim(),
      building_type: buildingType,
    });

    // Reset form
    setModel('');
    setEquipmentType('');
    setRoomName('HON Warehouse');
    setBuildingType('Warehouse');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Equipment</h2>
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
              placeholder="e.g., HP LaserJet"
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
              placeholder="e.g., printer, laptop, monitor"
              required
            />
          </div>

          <div className="form-section">
            <h3>Location (Optional)</h3>
            <p className="form-hint">Leave as default to add to warehouse</p>

            <div className="form-group">
              <label htmlFor="roomName">Room Name</label>
              <input
                id="roomName"
                type="text"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                placeholder="e.g., HON 4015B"
              />
            </div>

            <div className="form-group">
              <label htmlFor="buildingType">Building Type</label>
              <select
                id="buildingType"
                value={buildingType}
                onChange={(e) => setBuildingType(e.target.value as 'Classroom' | 'Office' | 'Warehouse')}
              >
                <option value="Warehouse">Warehouse</option>
                <option value="Classroom">Classroom</option>
                <option value="Office">Office</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Equipment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEquipmentModal;