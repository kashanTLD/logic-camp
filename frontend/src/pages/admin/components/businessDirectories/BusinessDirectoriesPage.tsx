import React, { useEffect, useMemo, useState } from 'react';
import { listUsers, type User } from '../../../../shared/api/users';
import { listDirectories, type BusinessDirectoryItem, deleteDirectory } from '../../../../shared/api/businessDirectories';
import BusinessDirectoriesToolbar from './BusinessDirectoriesToolbar';
import ProjectsPagination from '../projects/ProjectsPagination';
import AddEditBusinessModal from './modals/AddEditBusinessModal';
import DeleteBusinessModal from './modals/DeleteBusinessModal';

const BusinessDirectoriesPage: React.FC = () => {
  const [items, setItems] = useState<BusinessDirectoryItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [industry, setIndustry] = useState('');
  const [country, setCountry] = useState('');
  const [agentId, setAgentId] = useState('');

  const [agents, setAgents] = useState<{ value: string; label: string }[]>([]);

  const [openAddEdit, setOpenAddEdit] = useState<null | { id?: string }>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const loadAgents = async () => {
      try {
        const { users } = await listUsers(1, 200);
        const list = (users || []).filter((u: User) => (u.role || '').toLowerCase() === 'sales');
        setAgents(list.map((u: any) => ({ value: u._id, label: u.name || u.email })));
      } catch {}
    };
    loadAgents();
  }, []);

  const query = useMemo(() => {
    const params: Record<string, string> = { page: String(page), limit: '10' };
    if (search) params.search = search;
    if (status) params.status = status;
    if (industry) params.industry = industry;
    if (country) params.country = country;
    if (agentId) params.agent_id = agentId;
    const qs = new URLSearchParams(params).toString();
    return `/admin/business-directories?${qs}`;
  }, [page, search, status, industry, country, agentId]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await listDirectories({
          page,
          limit: 10,
          search,
          status: status as any,
          industry,
          country,
          agent_id: agentId || undefined,
        });
        setItems(res?.data?.items || []);
        console.log('BD items length:', (res?.data?.items || []).length);
        setPages(res?.data?.pagination?.pages || 1);
      } catch (e: any) {
        setError(e?.message || 'Failed to load business directories');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query, reloadKey]);

  const refresh = () => {
    // trigger useEffect by changing a key
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-4">
          <h1 className="text-white text-xl font-semibold flex items-center gap-2">
            Business Directories
            <span className="text-xs px-2 py-0.5 rounded-full border border-white/20 text-white/70">{items.length}</span>
          </h1>
          <button
            onClick={() => setOpenAddEdit({})}
            className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            Add Business
          </button>
        </div>

        <BusinessDirectoriesToolbar
          search={search}
          onSearchChange={(v) => { setPage(1); setSearch(v); }}
          status={status}
          onStatusChange={(v) => { setPage(1); setStatus(v); }}
          industry={industry}
          onIndustryChange={(v) => { setPage(1); setIndustry(v); }}
          country={country}
          onCountryChange={(v) => { setPage(1); setCountry(v); }}
          agentId={agentId}
          onAgentChange={(v) => { setPage(1); setAgentId(v); }}
          agents={agents}
        />

        {error && <div className="px-4 py-3 text-red-400">{error}</div>}

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Business</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Industry</th>
                <th className="px-4 py-3 font-medium">Country</th>
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {!loading && items.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={9}>No businesses found.</td></tr>
              )}
              {items.map((it) => {
                const created = it.created_at ? new Date(it.created_at) : null;
                const createdStr = created ? `${created.getFullYear()}-${String(created.getMonth()+1).padStart(2,'0')}-${String(created.getDate()).padStart(2,'0')}` : '-';
                return (
                  <tr key={it._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white">{it.business_name}</td>
                    <td className="px-4 py-3 text-white/80">{it.owner_name || '-'}</td>
                    <td className="px-4 py-3 text-white/80">{it.email || '-'}</td>
                    <td className="px-4 py-3 text-white/80">{it.phone_number || '-'}</td>
                    <td className="px-4 py-3 text-white/80 capitalize">{it.status}</td>
                    <td className="px-4 py-3 text-white/80">{it.industry || '-'}</td>
                    <td className="px-4 py-3 text-white/80">{it.country || '-'}</td>
                    <td className="px-4 py-3 text-white/60">{createdStr}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => setOpenAddEdit({ id: it._id })} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40">Edit</button>
                        <button onClick={() => setDeleteId(it._id)} className="px-2 py-1 rounded border border-red-400 text-red-300 hover:bg-red-400/10">Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ProjectsPagination
          page={page}
          pages={pages}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(pages, p + 1))}
        />
      </div>

      {openAddEdit && (
        <AddEditBusinessModal
          id={openAddEdit.id}
          open={!!openAddEdit}
          onClose={() => setOpenAddEdit(null)}
          onSaved={() => { setOpenAddEdit(null); setPage(1); refresh(); }}
        />
      )}

      {deleteId && (
        <DeleteBusinessModal
          open={!!deleteId}
          onCancel={() => setDeleteId(null)}
          onConfirm={async () => { await deleteDirectory(deleteId); setDeleteId(null); refresh(); }}
        />
      )}
    </div>
  );
};

export default BusinessDirectoriesPage;
