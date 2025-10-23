import React, { useState } from 'react';
import { Plus, Edit } from 'lucide-react';
import AddBusinessModal from './AddBusinessModal';
import EditBusinessModal from './EditBusinessModal';
import type { Business } from '../types/business';

interface BusinessActionsProps {
  onBusinessAdded?: (business: Business) => void;
  onBusinessUpdated?: (business: Business) => void;
  selectedBusiness?: Business | null;
  className?: string;
}

const BusinessActions: React.FC<BusinessActionsProps> = ({
  onBusinessAdded,
  onBusinessUpdated,
  selectedBusiness,
  className = ""
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBusiness, setEditBusiness] = useState<Business | null>(null);

  const handleAddBusiness = () => {
    setIsAddModalOpen(true);
  };

  const handleEditBusiness = () => {
    if (selectedBusiness) {
      setEditBusiness(selectedBusiness);
      setIsEditModalOpen(true);
    }
  };

  const handleBusinessAdded = (business: Business) => {
    onBusinessAdded?.(business);
  };

  const handleBusinessUpdated = (business: Business) => {
    onBusinessUpdated?.(business);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Add Business Button */}
      <button
        onClick={handleAddBusiness}
        className="w-full flex items-center gap-3 px-4 py-3 bg-parrot/10 hover:bg-parrot/20 border border-parrot/30 rounded-xl text-parrot transition-all duration-200 group"
        title="Add New Business"
      >
        <Plus size={18} className="group-hover:scale-110 transition-transform" />
        <span className="font-medium text-sm">Add Business</span>
      </button>

      {/* Edit Business Button */}
      <button
        onClick={handleEditBusiness}
        disabled={!selectedBusiness}
        className="w-full flex items-center gap-3 px-4 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-400 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-500/10"
        title={selectedBusiness ? "Edit Selected Business" : "Select a business to edit"}
      >
        <Edit size={18} className="group-hover:scale-110 transition-transform" />
        <span className="font-medium text-sm">Edit Business</span>
      </button>

      {/* Modals */}
      <AddBusinessModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onBusinessAdded={handleBusinessAdded}
      />

      <EditBusinessModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onBusinessUpdated={handleBusinessUpdated}
        business={editBusiness}
      />
    </div>
  );
};

export default BusinessActions;
