import React, { useState, useEffect } from 'react';
import type { Equipment, TransferEquipmentDTO } from '../types';

interface TransferModalProps {
  isOpen: boolean;
  equipment: Equipment | null;
  onClose: () => void;
  onSubmit: (id: number, data: TransferEquipmentDTO) => void;
}

const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  equipment,
  onClose,
  onSubmit,
}) => {
  const [roomName, setRoomName] = useState('');
  const [buildingType, setBuildingType] = useState<'Classroom' | 'Office' | 'Warehouse'>('Classroom');

  useEffect(() => {
    if (equipment) {
      setRoomName('');
      setBuildingType('Classroom');
    }
  }, [equipment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!equipment || !roomName.trim()) {
      alert('Please enter a room name');
      return;
    }

    onSubmit(equipment.id, {
      room_name: roomName.trim(),
      building_type: buildingType,
    });
  };

  if (!isOpen || !equipment) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Transfer Equipment</h2>
          <button className="modal-close" onClick={onClose}>✖</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-info">
            <p><strong>Equipment:</strong> {equipment.model}</p>
            <p><strong>Type:</strong> {equipment.equipment_type}</p>
          </div>

          <div className="form-section">
            <h3>Current Location</h3>
            <p> {equipment.room_name} ({equipment.building_type})</p>
          </div>

          <div className="form-section">
            <h3>New Location</h3>

            <div className="form-group">
              <label htmlFor="roomName">Room Name *</label>
              <input
                id="roomName"
                type="text"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                placeholder="e.g., HON 4015B"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="buildingType">Building Type *</label>
              <select
                id="buildingType"
                value={buildingType}
                onChange={(e) => setBuildingType(e.target.value as 'Classroom' | 'Office' | 'Warehouse')}
                required
              >
                <option value="Classroom">Classroom</option>
                <option value="Office">Office</option>
                <option value="Warehouse">Warehouse</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-transfer">
              Transfer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransferModal;