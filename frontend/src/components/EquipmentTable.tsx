import React from 'react';
import type { Equipment } from '../types';

interface EquipmentTableProps {
  equipment: Equipment[];
  onEdit: (item: Equipment) => void;
  onTransfer: (item: Equipment) => void;
  onDelete: (item: Equipment) => void;
}

const EquipmentTable: React.FC<EquipmentTableProps> = ({
  equipment,
  onEdit,
  onTransfer,
  onDelete,
}) => {
  if (equipment.length === 0) {
    return (
      <div className="empty-state">
        <p>No equipment found</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="equipment-table">
        <thead>
          <tr>
            <th>Model</th>
            <th>Type</th>
            <th>Location</th>
            <th>Building Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((item) => (
            <tr key={item.id}>
              <td>{item.model}</td>
              <td>{item.equipment_type.charAt(0).toUpperCase() + item.equipment_type.slice(1)}</td>
              <td>{item.room_name}</td>
              <td>
                <span className={`building-type building-type-${item.building_type.toLowerCase()}`}>
                  {item.building_type}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    onClick={() => onTransfer(item)}
                    className="btn-action btn-transfer"
                  >
                    Transfer
                  </button>
                  <button
                    onClick={() => onEdit(item)}
                    className="btn-action btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(item)}
                    className="btn-action btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EquipmentTable;