import React from 'react';

type Option = { value: string; label: string };

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  industry: string;
  onIndustryChange: (v: string) => void;
  country: string;
  onCountryChange: (v: string) => void;
  agentId: string;
  onAgentChange: (v: string) => void;
  agents: Option[];
};

const statuses: Option[] = [
  { value: '', label: 'All status' },
  { value: 'prospecting', label: 'Prospecting' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'interested', label: 'Interested' },
  { value: 'not_interested', label: 'Not Interested' },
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

const BusinessDirectoriesToolbar: React.FC<Props> = ({
  search, onSearchChange,
  status, onStatusChange,
  industry, onIndustryChange,
  country, onCountryChange,
  agentId, onAgentChange,
  agents,
}) => {
  return (
    <div className="flex flex-wrap gap-3 items-center justify-between px-4 py-3 border-b border-grey/50">
      <div className="flex items-center gap-3">
        <Input value={search} onChange={onSearchChange} placeholder="Search businesses..." />
        <Select value={status} onChange={onStatusChange} options={statuses} />
        <Input value={industry} onChange={onIndustryChange} placeholder="Industry" />
        <Input value={country} onChange={onCountryChange} placeholder="Country" />
        <Select value={agentId} onChange={onAgentChange} options={[{ value: '', label: 'All agents' }, ...agents]} />
      </div>
    </div>
  );
};

export default BusinessDirectoriesToolbar;
