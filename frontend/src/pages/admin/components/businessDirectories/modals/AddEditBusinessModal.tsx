import React, { useEffect, useState } from 'react';
import { createDirectory, getDirectory, updateDirectory, type BDStatus } from '../../../../../shared/api/businessDirectories';

type Props = {
  id?: string;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
};

const statuses: { value: BDStatus; label: string }[] = [
  { value: 'prospecting', label: 'Prospecting' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'interested', label: 'Interested' },
  { value: 'not_interested', label: 'Not Interested' },
];

const AddEditBusinessModal: React.FC<Props> = ({ id, open, onClose, onSaved }) => {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [business_name, setBusinessName] = useState('');
  const [owner_name, setOwnerName] = useState('');
  const [source, setSource] = useState('');
  const [email, setEmail] = useState('');
  const [phone_number, setPhoneNumber] = useState('');
  const [status, setStatus] = useState<BDStatus>('prospecting');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('');
  const [postal_code, setPostalCode] = useState('');
  const [industry, setIndustry] = useState('');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!open) return;
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const item = await getDirectory(id);
        setBusinessName(item.business_name || '');
        setOwnerName(item.owner_name || '');
        setSource(item.source || '');
        setEmail(item.email || '');
        setPhoneNumber(item.phone_number || '');
        setStatus(item.status || 'prospecting');
        setAddress(item.address || '');
        setCountry(item.country || '');
        setPostalCode(item.postal_code || '');
        setIndustry(item.industry || '');
        setWebsite(item.website || '');
      } catch (e: any) {
        setError(e?.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [open, id]);

  const reset = () => {
    setBusinessName('');
    setOwnerName('');
    setSource('');
    setEmail('');
    setPhoneNumber('');
    setStatus('prospecting');
    setAddress('');
    setCountry('');
    setPostalCode('');
    setIndustry('');
    setWebsite('');
    setError(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!business_name.trim()) { setError('Business name is required'); return; }
    try {
      setSubmitting(true);
      const body = {
        business_name: business_name.trim(),
        owner_name: owner_name || undefined,
        source: source || undefined,
        email: email || undefined,
        phone_number: phone_number || undefined,
        status,
        address: address || undefined,
        country: country || undefined,
        postal_code: postal_code || undefined,
        industry: industry || undefined,
        website: website || undefined,
      };
      if (id) await updateDirectory(id, body);
      else await createDirectory(body);
      onSaved();
      reset();
    } catch (e: any) {
      setError(e?.message || 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-grey/90 rounded-lg border border-grey/50 w-full max-w-3xl overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-2">
          <div className="text-white font-medium">{id ? 'Edit Business' : 'Add Business'}</div>
          <button type="button" onClick={onClose} className="text-white/70 hover:text-white">✕</button>
        </div>
        <div className="p-4">
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <label className="block text-white/70 text-sm mb-1">Business Name</label>
              <input value={business_name} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-white/70 text-sm mb-1">Owner Name</label>
              <input value={owner_name} onChange={(e) => setOwnerName(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1">Source</label>
              <input value={source} onChange={(e) => setSource(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Phone</label>
              <input value={phone_number} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as BDStatus)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90">
                {statuses.map(s => (<option key={s.value} value={s.value}>{s.label}</option>))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-white/70 text-sm mb-1">Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Country</label>
              <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-1">Postal Code</label>
              <input value={postal_code} onChange={(e) => setPostalCode(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-1">Industry</label>
              <input value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-white/70 text-sm mb-1">Website</label>
              <input value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full bg-transparent border border-white/20 rounded px-2 py-1.5 text-white/90" />
            </div>

            {error && <div className="md:col-span-4 text-red-400 text-sm">{error}</div>}
            {loading && id && <div className="md:col-span-4 text-white/60 text-sm">Loading...</div>}

            <div className="md:col-span-4 flex items-center gap-2 justify-end pt-1">
              <button type="button" onClick={onClose} className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Cancel</button>
              <button disabled={submitting} className="px-3 py-1.5 rounded border border-aqua text-aqua hover:bg-aqua/10 disabled:opacity-60">
                {submitting ? (id ? 'Saving...' : 'Creating...') : (id ? 'Save Changes' : 'Create')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEditBusinessModal;
