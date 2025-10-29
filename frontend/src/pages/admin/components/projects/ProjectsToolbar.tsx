import React from 'react';

interface Option { value: string; label: string }

interface ProjectsToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  priority: string;
  onPriorityChange: (v: string) => void;
  managerId: string;
  onManagerChange: (v: string) => void;
  salesId: string;
  onSalesChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  customerId: string;
  onCustomerChange: (v: string) => void;
  managers: Option[];
  sales: Option[];
  customers: Option[];
}

const priorities: Option[] = [
  { value: '', label: 'All priorities' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

const statuses: Option[] = [
  { value: '', label: 'All status' },
  { value: 'planning', label: 'Planning' },
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const Select: React.FC<{ value: string; onChange: (v: string) => void; options: Option[] }> = ({ value, onChange, options }) => (
  <select
    className="bg-black/70 border border-white/20 text-white/90 text-sm rounded px-2 py-2 hover:bg-black/80 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/10 transition-colors"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    {options.map(o => (<option key={o.value || o.label} value={o.value}>{o.label}</option>))}
  </select>
);

const Input: React.FC<{ value: string; onChange: (v: string) => void; placeholder?: string }> = ({ value, onChange, placeholder }) => (
  <input
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 placeholder-white/40"
  />
);

const ProjectsToolbar: React.FC<ProjectsToolbarProps> = ({
  search, onSearchChange,
  priority, onPriorityChange,
  managerId, onManagerChange,
  salesId, onSalesChange,
  status, onStatusChange,
  customerId, onCustomerChange,
  managers, sales, customers,
}) => {
  return (
    <div className="flex flex-wrap gap-3 items-center justify-between px-4 py-3 border-b border-grey/50">
      <div className="flex items-center gap-3">
        <Input value={search} onChange={onSearchChange} placeholder="Search projects..." />
        <Select value={priority} onChange={onPriorityChange} options={priorities} />
        <Select value={status} onChange={onStatusChange} options={statuses} />
        <Select value={managerId} onChange={onManagerChange} options={[{ value: '', label: 'All managers' }, ...managers]} />
        <Select value={salesId} onChange={onSalesChange} options={[{ value: '', label: 'All sales' }, ...sales]} />
        <Select value={customerId} onChange={onCustomerChange} options={[{ value: '', label: 'All customers' }, ...customers]} />
      </div>
    </div>
  );
};

export default ProjectsToolbar;
