import { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import EquipmentTable from './components/EquipmentTable';
import AddEquipmentModal from './components/AddEquipmentModal';
import EditEquipmentModal from './components/EditEquipmentModal';
import TransferModal from './components/TransferModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import { equipmentAPI } from './services/api';
import type { Equipment, CreateEquipmentDTO, UpdateEquipmentDTO, TransferEquipmentDTO } from './types';
import './App.css';

function App() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [filteredEquipment, setFilteredEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [buildingFilter, setBuildingFilter] = useState('All');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  // Fetch equipment
  const fetchEquipment = async () => {
    try {
      setLoading(true);
      const data = await equipmentAPI.getAll();
      setEquipment(data);
      setFilteredEquipment(data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
      alert('Failed to load equipment');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  // Filter equipment
  useEffect(() => {
    let filtered = equipment;

    // Filter by building type
    if (buildingFilter !== 'All') {
      filtered = filtered.filter(item => item.building_type === buildingFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.equipment_type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEquipment(filtered);
  }, [equipment, buildingFilter, searchTerm]);

  // Add equipment
  const handleAddEquipment = async (data: CreateEquipmentDTO) => {
    try {
      await equipmentAPI.create(data);
      await fetchEquipment();
      setIsAddModalOpen(false);
      alert('Equipment added successfully!');
    } catch (error) {
      console.error('Error adding equipment:', error);
      alert('Failed to add equipment');
    }
  };

  // Edit equipment
  const handleEditEquipment = async (id: number, data: UpdateEquipmentDTO) => {
    try {
      await equipmentAPI.update(id, data);
      await fetchEquipment();
      setIsEditModalOpen(false);
      setSelectedEquipment(null);
      alert('Equipment updated successfully!');
    } catch (error) {
      console.error('Error updating equipment:', error);
      alert('Failed to update equipment');
    }
  };

  // Transfer equipment
  const handleTransferEquipment = async (id: number, data: TransferEquipmentDTO) => {
    try {
      await equipmentAPI.transfer(id, data);
      await fetchEquipment();
      setIsTransferModalOpen(false);
      setSelectedEquipment(null);
      alert('Equipment transferred successfully!');
    } catch (error) {
      console.error('Error transferring equipment:', error);
      alert('Failed to transfer equipment');
    }
  };

  // Delete equipment
  const handleDeleteEquipment = async (id: number) => {
    try {
      await equipmentAPI.delete(id);
      await fetchEquipment();
      setIsDeleteModalOpen(false);
      setSelectedEquipment(null);
      alert('Equipment deleted successfully!');
    } catch (error) {
      console.error('Error deleting equipment:', error);
      alert('Failed to delete equipment');
    }
  };

  // Open modals
  const openEditModal = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsEditModalOpen(true);
  };

  const openTransferModal = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsTransferModalOpen(true);
  };

  const openDeleteModal = (item: Equipment) => {
    setSelectedEquipment(item);
    setIsDeleteModalOpen(true);
  };

  if (loading) {
    return (
      <div className="app">
        <Header />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <StatsCards equipment={equipment} />
        
        <div className="inventory-section">
          <h2>Equipment Overview</h2>
          
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            buildingFilter={buildingFilter}
            onBuildingFilterChange={setBuildingFilter}
            onAddClick={() => setIsAddModalOpen(true)}
          />
          
          <EquipmentTable
            equipment={filteredEquipment}
            onEdit={openEditModal}
            onTransfer={openTransferModal}
            onDelete={openDeleteModal}
          />
        </div>
      </main>

      <AddEquipmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddEquipment}
      />

      <EditEquipmentModal
        isOpen={isEditModalOpen}
        equipment={selectedEquipment}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedEquipment(null);
        }}
        onSubmit={handleEditEquipment}
      />

      <TransferModal
        isOpen={isTransferModalOpen}
        equipment={selectedEquipment}
        onClose={() => {
          setIsTransferModalOpen(false);
          setSelectedEquipment(null);
        }}
        onSubmit={handleTransferEquipment}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        equipment={selectedEquipment}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedEquipment(null);
        }}
        onConfirm={handleDeleteEquipment}
      />
    </div>
  );
}

export default App;