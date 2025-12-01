import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { Equipment } from '../types';

interface StatsCardsProps {
  equipment: Equipment[];
}

const COLORS = {
  Classroom: '#009374',
  Office: '#9CCB3B',
  Warehouse: '#006747',
};

const StatsCards: React.FC<StatsCardsProps> = ({ equipment }) => {
  const classroomCount = equipment.filter(e => e.building_type === 'Classroom').length;
  const officeCount = equipment.filter(e => e.building_type === 'Office').length;
  const warehouseCount = equipment.filter(e => e.building_type === 'Warehouse').length;

  const data = [
    { name: 'Classroom', value: classroomCount },
    { name: 'Office', value: officeCount },
    { name: 'Warehouse', value: warehouseCount },
  ].filter(item => item.value > 0);

  const totalCount = equipment.length;

  return (
    <div className="stats-section">
      <div className="stats-header">
        <h2>Equipment Distribution</h2>
        <div className="total-count">
          <span className="total-label">Total Equipment:</span>
          <span className="total-number">{totalCount}</span>
        </div>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value, percent }) => `${name}: ${value} (${((percent ?? 0) * 100).toFixed(0)}%)`}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend wrapperStyle={{ color: '#303434' }}
              iconType="square"/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsCards;