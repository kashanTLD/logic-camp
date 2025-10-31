import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { deleteActivityLog, deleteAllActivityLogs, listActivityLogs } from '../../../../shared/api/activity';
import type { ActivityLog, ListParams } from '../../../../shared/api/activity';

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
  <select {...props} className={`bg-black/40 border border-grey/50 text-white/80 text-sm rounded px-3 py-2 w-full ${props.className || ''}`} />
);

const entityTypes = [
  '',
  'users','customers','leads','projects','project_services','goals','tasks','files','notifications','notification_types','messages','message_attachments','business_directories','customer_charge_details','upsells'
];

const actions = ['', 'create','update','delete','view'];

const pretty = (obj: any) => {
  try { return JSON.stringify(obj, null, 2); } catch { return String(obj); }
};

const ActivityLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);

  const [entityType, setEntityType] = useState('');
  const [action, setAction] = useState<'' | 'create' | 'update' | 'delete' | 'view'>('');
  const [userId, setUserId] = useState('');
  const [entityId, setEntityId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const filters: ListParams = useMemo(() => ({ entity_type: entityType, entity_id: entityId, action, user_id: userId, start_date: startDate, end_date: endDate }), [entityType, entityId, action, userId, startDate, endDate]);

  const load = async () => {
    setLoading(true);
    try {
      const res = await listActivityLogs({ page, limit, ...filters });
      const data = (res as any)?.data ?? res;
      setLogs(data?.logs || data?.data?.logs || []);
      const p = data?.pagination || data?.data?.pagination;
      setPages(p?.pages || 1);
      setTotal(p?.total || 0);
    } catch (e: any) {
      toast.error(e?.message || 'Failed to load activity logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, filters]);

  const resetFilters = () => {
    setEntityType(''); setAction(''); setUserId(''); setEntityId(''); setStartDate(''); setEndDate(''); setPage(1);
  };

  const onDelete = async (id: string) => {
    const ok = window.confirm('Delete this activity log?');
    if (!ok) return;
    setBusyId(id);
    try {
      await deleteActivityLog(id);
      toast.success('Activity log deleted');
      await load();
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete');
    } finally {
      setBusyId(null);
    }
  };

  const onDeleteAll = async () => {
    if (!window.confirm('This will permanently delete ALL activity logs. Continue?')) return;
    if (!window.confirm('Are you absolutely sure? This cannot be undone.')) return;
    setBusyId('all');
    try {
      const res = await deleteAllActivityLogs();
      const msg = (res as any)?.message || 'All activity logs deleted';
      toast.success(msg);
      setPage(1);
      await load();
    } catch (e: any) {
      toast.error(e?.message || 'Failed to delete all');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
          <h1 className="text-white text-xl font-semibold">Activity Logs</h1>
          <button disabled={busyId==='all'} onClick={onDeleteAll} className="px-3 py-1.5 rounded-md border border-red-500/40 text-red-300 disabled:opacity-40 hover:text-red-200 hover:border-red-400 transition-colors">Delete All</button>
        </div>

        <div className="p-4 grid grid-cols-1 md:grid-cols-6 gap-3 border-b border-grey/50">
          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">Entity Type</label>
            <Select value={entityType} onChange={(e) => { setEntityType(e.target.value); setPage(1); }}>
              {entityTypes.map((t) => <option key={t} value={t}>{t || 'All'}</option>)}
            </Select>
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Action</label>
            <Select value={action} onChange={(e) => { setAction(e.target.value as '' | 'create' | 'update' | 'delete' | 'view'); setPage(1); }}>
              {actions.map((a) => <option key={a} value={a}>{a || 'All'}</option>)}
            </Select>
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">User ID</label>
            <Input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="User ID" />
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Entity ID</label>
            <Input value={entityId} onChange={(e) => setEntityId(e.target.value)} placeholder="Entity ID" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">Start Date</label>
            <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-white/70 text-sm mb-1">End Date</label>
            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <div className="md:col-span-2 flex items-end gap-2">
            <button onClick={() => { setPage(1); load(); }} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Apply</button>
            <button onClick={resetFilters} className="px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Reset</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Entity Type</th>
                <th className="px-4 py-3 font-medium">Action</th>
                <th className="px-4 py-3 font-medium">Entity ID</th>
                <th className="px-4 py-3 font-medium w-48">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={6}>Loading...</td></tr>
              )}
              {!loading && logs.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={6}>No activity logs found.</td></tr>
              )}
              {logs.map((log) => {
                const u: any = (log.changed_by as any);
                const isOpen = !!expanded[log._id];
                return (
                  <React.Fragment key={log._id}>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-white/80">{new Date(log.created_at).toLocaleString()}</td>
                      <td className="px-4 py-3 text-white/80">{u?.name || u?.email || String(u)}</td>
                      <td className="px-4 py-3 text-white/80">{log.entity_type}</td>
                      <td className="px-4 py-3 text-white/80">{log.action}</td>
                      <td className="px-4 py-3 text-white/80">{log.entity_id}</td>
                      <td className="px-4 py-3 text-white/80">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setExpanded((x) => ({ ...x, [log._id]: !isOpen }))} className="px-2 py-1 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">
                            {isOpen ? 'Hide' : 'Details'}
                          </button>
                          <button disabled={busyId===log._id} onClick={() => onDelete(log._id)} className="px-2 py-1 rounded-md border border-red-500/40 text-red-300 disabled:opacity-40 hover:text-red-200 hover:border-red-400 transition-colors">Delete</button>
                        </div>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-white/5">
                        <td className="px-4 py-3 text-white/70" colSpan={6}>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <div className="text-white/80 font-medium mb-2">Old Data</div>
                              <pre className="bg-black/40 p-3 rounded border border-white/10 overflow-auto text-xs whitespace-pre-wrap">{pretty((log as any).old_data)}</pre>
                            </div>
                            <div>
                              <div className="text-white/80 font-medium mb-2">New Data</div>
                              <pre className="bg-black/40 p-3 rounded border border-white/10 overflow-auto text-xs whitespace-pre-wrap">{pretty((log as any).new_data)}</pre>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-grey/50 text-white/70 text-sm">
          <div>
            Page {page} of {pages} • Total {total}
          </div>
          <div className="flex items-center gap-2">
            <button disabled={page<=1} onClick={() => setPage((p) => Math.max(1, p-1))} className="px-2 py-1 rounded-md border border-white/20 disabled:opacity-40">Prev</button>
            <button disabled={page>=pages} onClick={() => setPage((p) => Math.min(pages, p+1))} className="px-2 py-1 rounded-md border border-white/20 disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogsPage;
