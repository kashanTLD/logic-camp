import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';
import UpsellsModal from './projectDetailPageComponents/UpsellsModal';
import AddUpsellModal from './projectDetailPageComponents/AddUpsellModal';
import EditUpsellModal from './projectDetailPageComponents/EditUpsellModal';
import RecurringsModal, { type ProjectRecurringEntry } from './projectDetailPageComponents/RecurringsModal';
import EditRecurringModal from './projectDetailPageComponents/EditRecurringModal';

interface ProjectDetailPayload {
  success?: boolean;
  data?: {
    project: any;
    tasks: any[];
    progress: number;
  };
}

interface RecurringsListResponse { success?: boolean; data?: { recurrings: ProjectRecurringEntry[]; pagination?: any } }

interface UpsellResponse {
  success?: boolean;
  data?: {
    upsells: any[];
  }
}

const formatDate = (iso: string | Date | undefined) => {
  if (!iso) return '-';
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [project, setProject] = useState<any | null>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [progress, setProgress] = useState<number>(0);

  const [recurringOpen, setRecurringOpen] = useState(false);
  const [recurringLoading, setRecurringLoading] = useState(false);
  const [recurrings, setRecurrings] = useState<ProjectRecurringEntry[]>([]);
  const [recurringSubmitting, setRecurringSubmitting] = useState(false);
  const [editRecurringOpen, setEditRecurringOpen] = useState(false);
  const [selectedRecurring, setSelectedRecurring] = useState<ProjectRecurringEntry | null>(null);
  const [editRecurringDate, setEditRecurringDate] = useState<string>('');
  const [editRecurringAmount, setEditRecurringAmount] = useState<string>('');
  const [editRecurringMessage, setEditRecurringMessage] = useState<string>('');

  const [upsellsOpen, setUpsellsOpen] = useState(false);
  const [upsellsLoading, setUpsellsLoading] = useState(false);
  const [upsells, setUpsells] = useState<any[]>([]);
  const [addUpsellOpen, setAddUpsellOpen] = useState(false);
  const [editUpsellOpen, setEditUpsellOpen] = useState(false);
  const [selectedUpsell, setSelectedUpsell] = useState<any | null>(null);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesOptions, setServicesOptions] = useState<any[]>([]);
  const [newUpsellService, setNewUpsellService] = useState<string>('');
  const [newUpsellAmount, setNewUpsellAmount] = useState<string>('');
  const [newUpsellComments, setNewUpsellComments] = useState<string>('');
  const [createSubmitting, setCreateSubmitting] = useState(false);
  const [editStatus, setEditStatus] = useState<string>('pending');

  const openEditUpsell = (u: any) => {
    setSelectedUpsell(u);
    setNewUpsellAmount(String(u.amount ?? ''));
    setNewUpsellComments(u.comments ?? '');
    setEditStatus((u.payment_status as string) || 'pending');
    setEditUpsellOpen(true);
  };

  const closeEditUpsell = () => {
    setEditUpsellOpen(false);
    setSelectedUpsell(null);
    setNewUpsellAmount('');
    setNewUpsellComments('');
    setEditStatus('pending');
  };

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<ProjectDetailPayload>(`/admin/projects/${id}`);
        const payload = (res as any)?.data ?? res;
        const data = payload?.data ?? payload;
        setProject(data?.project || null);
        setTasks(data?.tasks || []);
        setProgress(data?.progress || 0);
      } catch (e: any) {
        setError(e?.message || 'Failed to load project');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const customerName = useMemo(() => {
    return project?.customer_id?.name || project?.customer_id?.company_name || '-';
  }, [project]);

  const services = useMemo(() => {
    return Array.isArray(project?.services) ? project.services : [];
  }, [project]);

  const openRecurring = async () => {
    if (!id) return;
    setRecurringOpen(true);
    setRecurringLoading(true);
    try {
      const res = await api.get<RecurringsListResponse>(`/admin/projects/${id}/recurrings`);
      const payload = (res as any)?.data ?? res;
      const data = payload?.data ?? payload;
      setRecurrings((data?.recurrings as any[]) || []);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to load recurrings';
      toast.error(msg);
    }
    finally { setRecurringLoading(false); }
  };

  const createRecurring = async (payload: { date: string; amount: number; message?: string }) => {
    if (!id) return;
    setRecurringSubmitting(true);
    try {
      await api.post(`/admin/projects/${id}/recurrings`, payload);
      toast.success('Recurring added');
      const res = await api.get<RecurringsListResponse>(`/admin/projects/${id}/recurrings`);
      const json = (res as any)?.data ?? res;
      const data = json?.data ?? json;
      setRecurrings((data?.recurrings as any[]) || []);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to add recurring';
      toast.error(msg);
    } finally {
      setRecurringSubmitting(false);
    }
  };

  const deleteRecurring = async (recurringId: string) => {
    if (!id) return;
    const ok = window.confirm('Delete this recurring?');
    if (!ok) return;
    try {
      await api.delete(`/admin/projects/${id}/recurrings/${recurringId}`);
      toast.success('Recurring deleted');
      const res = await api.get<RecurringsListResponse>(`/admin/projects/${id}/recurrings`);
      const json = (res as any)?.data ?? res;
      const data = json?.data ?? json;
      setRecurrings((data?.recurrings as any[]) || []);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to delete recurring';
      toast.error(msg);
    }
  };

  const openEditRecurring = (entry: ProjectRecurringEntry) => {
    setSelectedRecurring(entry);
    const d = typeof entry.date === 'string' ? new Date(entry.date) : entry.date;
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setEditRecurringDate(`${y}-${m}-${day}`);
    setEditRecurringAmount(String(entry.amount ?? ''));
    setEditRecurringMessage(entry.message ?? '');
    setEditRecurringOpen(true);
  };

  const closeEditRecurring = () => {
    setEditRecurringOpen(false);
    setSelectedRecurring(null);
    setEditRecurringDate('');
    setEditRecurringAmount('');
    setEditRecurringMessage('');
  };

  const submitEditRecurring = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !selectedRecurring || !(selectedRecurring as any)._id) return;
    setRecurringSubmitting(true);
    try {
      await api.patch(`/admin/projects/${id}/recurrings/${(selectedRecurring as any)._id}`, {
        date: editRecurringDate,
        amount: parseFloat(editRecurringAmount),
        message: editRecurringMessage || undefined,
      });
      toast.success('Recurring updated');
      const res = await api.get<RecurringsListResponse>(`/admin/projects/${id}/recurrings`);
      const json = (res as any)?.data ?? res;
      const data = json?.data ?? json;
      setRecurrings((data?.recurrings as any[]) || []);
      closeEditRecurring();
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to update recurring';
      toast.error(msg);
    } finally {
      setRecurringSubmitting(false);
    }
  };

  const openUpsells = async () => {
    if (!id) return;
    setUpsellsOpen(true);
    setUpsellsLoading(true);
    try {
      const res = await api.get<UpsellResponse>(`/admin/projects/${id}/upsells`);
      const payload = (res as any)?.data ?? res;
      const data = payload?.data ?? payload;
      setUpsells(data?.upsells || []);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to load upsells';
      toast.error(msg);
    }
    finally { setUpsellsLoading(false); }
  };

  const openAddUpsell = async () => {
    if (!id) return;
    setAddUpsellOpen(true);
    if (servicesOptions.length === 0) {
      setServicesLoading(true);
      try {
        const res = await api.get<any>(`/admin/services`);
        const payload = (res as any)?.data ?? res;
        const data = payload?.data ?? payload;
        const list = Array.isArray(data) ? data : (data?.services || data?.data || []);
        setServicesOptions(Array.isArray(list) ? list : []);
      } catch (e: any) {
        const msg = e?.data?.message || e?.message || 'Failed to load services';
        toast.error(msg);
      }
      finally { setServicesLoading(false); }
    }
  };

  const submitUpsell = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newUpsellService || !newUpsellAmount) return;
    setCreateSubmitting(true);
    try {
      // Ensure project-service mapping from selected catalog service
      const ensureRes = await api.post<any>(`/admin/projects/${id}/services/ensure`, { service_id: newUpsellService });
      const ensurePayload = (ensureRes as any)?.data ?? ensureRes;
      const ensureData = ensurePayload?.data ?? ensurePayload;
      const mapping = ensureData?.mapping ?? ensureData;
      const mappingId = mapping?._id;

      await api.post(`/admin/projects/${id}/upsells`, {
        project_service_id: mappingId,
        amount: parseFloat(newUpsellAmount),
        comments: newUpsellComments || undefined,
      });
      toast.success('Upsell created');
      // refresh upsells list
      const res = await api.get<UpsellResponse>(`/admin/projects/${id}/upsells`);
      const payload = (res as any)?.data ?? res;
      const data = payload?.data ?? payload;
      setUpsells(data?.upsells || []);
      // reset form
      setNewUpsellService('');
      setNewUpsellAmount('');
      setNewUpsellComments('');
      setAddUpsellOpen(false);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to create upsell';
      toast.error(msg);
    }
    finally { setCreateSubmitting(false); }
  };

  const submitEditUpsell = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !selectedUpsell) return;
    setCreateSubmitting(true);
    try {
      await api.patch(`/admin/projects/${id}/upsells/${selectedUpsell._id}`, {
        amount: parseFloat(newUpsellAmount),
        comments: newUpsellComments || undefined,
        payment_status: editStatus,
      });
      toast.success('Upsell updated');
      const res = await api.get<UpsellResponse>(`/admin/projects/${id}/upsells`);
      const payload = (res as any)?.data ?? res;
      const data = payload?.data ?? payload;
      setUpsells(data?.upsells || []);
      closeEditUpsell();
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to update upsell';
      toast.error(msg);
    } finally {
      setCreateSubmitting(false);
    }
  };

  const deleteUpsell = async (u: any) => {
    if (!id) return;
    const ok = window.confirm('Delete this upsell?');
    if (!ok) return;
    try {
      await api.delete(`/admin/projects/${id}/upsells/${u._id}`);
      toast.success('Upsell deleted');
      const res = await api.get<UpsellResponse>(`/admin/projects/${id}/upsells`);
      const payload = (res as any)?.data ?? res;
      const data = payload?.data ?? payload;
      setUpsells(data?.upsells || []);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to delete upsell';
      toast.error(msg);
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="bg-grey/80 rounded-lg border border-grey/50 p-6 text-white">Loading...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="p-4">
        <div className="bg-grey/80 rounded-lg border border-grey/50 p-6 text-red-400">{error || 'Project not found'}</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-white text-xl font-semibold">{project.name}</h1>
            <div className="text-white/60 text-sm">Customer: {customerName}</div>
          </div>
          <div className="flex gap-2">
            <button onClick={openUpsells} className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Upsells</button>
            <button onClick={openRecurring} className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Recurrings</button>
            <Link to="/admin/projects" className="inline-flex items-center px-3 py-1.5 rounded-md border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-colors">Back</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div className="bg-black/20 rounded-md border border-white/10 p-4">
            <div className="text-white font-medium mb-2">Overview</div>
            <div className="text-white/80 text-sm space-y-1">
              <div>Status: <span className="capitalize">{project.status}</span></div>
              <div>Priority: <span className="capitalize">{project.priority}</span></div>
              <div>Created: {formatDate(project.created_at)}</div>
              <div>Updated: {formatDate(project.updated_at)}</div>
            </div>
          </div>

          <div className="bg-black/20 rounded-md border border-white/10 p-4">
            <div className="text-white font-medium mb-2">Financials</div>
            <div className="text-white/80 text-sm space-y-1">
              <div>Total Amount: {project.total_amount ?? '-'}</div>
              <div>Sale Price: {project.sale_price ?? '-'}</div>
              <div>Monthly Recurring Amount: {project.monthly_recurring_amount ?? '-'}</div>
              <div>Monthly Recurring Date: {project.monthly_recurring_date ?? '-'}</div>
            </div>
          </div>

          <div className="bg-black/20 rounded-md border border-white/10 p-4">
            <div className="text-white font-medium mb-2">Services</div>
            <div className="flex flex-wrap gap-2">
              {services.length === 0 && <span className="text-white/60 text-sm">-</span>}
              {services.map((s: string, i: number) => (
                <span key={`${s}-${i}`} className="text-xs px-2 py-1 rounded border border-white/10 text-white/80">{s}</span>
              ))}
            </div>
          </div>

          <div className="bg-black/20 rounded-md border border-white/10 p-4">
            <div className="text-white font-medium mb-2">Progress</div>
            <div className="h-2 w-full bg-white/10 rounded">
              <div className="h-2 bg-aqua rounded" style={{ width: `${progress}%` }} />
            </div>
            <div className="text-white/70 text-sm mt-1">{progress}%</div>
          </div>
        </div>

        {project.description && (
          <div className="p-4">
            <div className="text-white font-medium mb-2">Description</div>
            <div className="text-white/80 text-sm whitespace-pre-wrap">{project.description}</div>
          </div>
        )}

        <div className="p-4">
          <div className="text-white font-medium mb-2">Tasks</div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-white/60 text-sm">
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Assignee</th>
                  <th className="px-4 py-2">Service</th>
                  <th className="px-4 py-2">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-grey/50">
                {tasks.length === 0 && (
                  <tr><td className="px-4 py-6 text-white/60" colSpan={5}>No tasks.</td></tr>
                )}
                {tasks.map((t: any) => (
                  <tr key={t._id} className="hover:bg-white/5">
                    <td className="px-4 py-2 text-white">{t.title}</td>
                    <td className="px-4 py-2 text-white/80 capitalize">{t.status}</td>
                    <td className="px-4 py-2 text-white/80">{t.tech_employee_id?.name || '-'}</td>
                    <td className="px-4 py-2 text-white/80">{t.project_service_id?.service_id?.name || '-'}</td>
                    <td className="px-4 py-2 text-white/60">{formatDate(t.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <RecurringsModal
        open={recurringOpen}
        loading={recurringLoading}
        recurrings={recurrings}
        submitting={recurringSubmitting}
        onClose={() => setRecurringOpen(false)}
        onCreate={createRecurring}
        onDelete={deleteRecurring}
        onEdit={openEditRecurring}
      />

      <UpsellsModal
        open={upsellsOpen}
        loading={upsellsLoading}
        upsells={upsells}
        onClose={() => setUpsellsOpen(false)}
        onAddClick={openAddUpsell}
        onEdit={openEditUpsell}
        onDelete={deleteUpsell}
      />

      <AddUpsellModal
        open={addUpsellOpen}
        servicesLoading={servicesLoading}
        servicesOptions={servicesOptions}
        newUpsellService={newUpsellService}
        newUpsellAmount={newUpsellAmount}
        newUpsellComments={newUpsellComments}
        createSubmitting={createSubmitting}
        onClose={() => setAddUpsellOpen(false)}
        onChangeService={setNewUpsellService}
        onChangeAmount={setNewUpsellAmount}
        onChangeComments={setNewUpsellComments}
        onSubmit={submitUpsell}
      />

      <EditUpsellModal
        open={editUpsellOpen}
        selectedUpsell={selectedUpsell}
        amount={newUpsellAmount}
        comments={newUpsellComments}
        status={editStatus}
        submitting={createSubmitting}
        onClose={closeEditUpsell}
        onChangeAmount={setNewUpsellAmount}
        onChangeComments={setNewUpsellComments}
        onChangeStatus={setEditStatus}
        onSubmit={submitEditUpsell}
      />

      <EditRecurringModal
        open={editRecurringOpen}
        selectedRecurring={selectedRecurring as any}
        date={editRecurringDate}
        amount={editRecurringAmount}
        message={editRecurringMessage}
        submitting={recurringSubmitting}
        onClose={closeEditRecurring}
        onChangeDate={setEditRecurringDate}
        onChangeAmount={setEditRecurringAmount}
        onChangeMessage={setEditRecurringMessage}
        onSubmit={submitEditRecurring}
      />
    </div>
  );
};

export default ProjectDetailPage;
