import React from 'react';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  buildingFilter: string;
  onBuildingFilterChange: (value: string) => void;
  onAddClick: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  onSearchChange,
  buildingFilter,
  onBuildingFilterChange,
  onAddClick,
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-left">
        <input
          type="text"
          placeholder="🔍 Search equipment"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        <select
          value={buildingFilter}
          onChange={(e) => onBuildingFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Locations</option>
          <option value="Warehouse">Warehouse</option>
          <option value="Classroom">Classroom</option>
          <option value="Office">Office</option>
        </select>
      </div>
      <button onClick={onAddClick} className="btn-add">
        + Add Equipment
      </button>
    </div>
  );
};

export default FilterBar;