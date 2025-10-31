import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../../../shared/api';
import { toast } from 'sonner';
import UpsellsModal from './projectDetailPageComponents/UpsellsModal';
import AddUpsellModal from './projectDetailPageComponents/AddUpsellModal';
import EditUpsellModal from './projectDetailPageComponents/EditUpsellModal';
import RecurringsModal, { type ProjectRecurringEntry } from './projectDetailPageComponents/RecurringsModal';
import EditRecurringModal from './projectDetailPageComponents/EditRecurringModal';
import HeaderBar from './projectDetailPageComponents/HeaderBar';
import OverviewCard from './projectDetailPageComponents/OverviewCard';
import FinancialsCard from './projectDetailPageComponents/FinancialsCard';
import ServicesCard from './projectDetailPageComponents/ServicesCard';
import ProgressCard from './projectDetailPageComponents/ProgressCard';
import DescriptionBlock from './projectDetailPageComponents/DescriptionBlock';
import TasksTable from './projectDetailPageComponents/TasksTable';
import QuickLinksModal from './modals/QuickLinksModal';
import { updateProject } from '../../../../shared/api/projects';
import AddTaskModal from './modals/AddTaskModal';
import { type ProjectDetailPayload, type RecurringsListResponse, type UpsellResponse } from './projectDetailPageComponents/types';

 

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [project, setProject] = useState<any | null>(null);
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
  
  // Add Task modal
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [tasksRefreshKey, setTasksRefreshKey] = useState(0);

  // Quick Links modal
  const [quickLinksOpen, setQuickLinksOpen] = useState(false);
  const [quickLinksDraft, setQuickLinksDraft] = useState<Array<{ title: string; link: string }>>([]);
  const [quickLinksSubmitting, setQuickLinksSubmitting] = useState(false);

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
        <HeaderBar
          projectName={project.name}
          customerName={customerName}
          onOpenUpsells={openUpsells}
          onOpenRecurrings={openRecurring}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <OverviewCard
            status={project.status}
            priority={project.priority}
            createdAt={project.created_at}
            updatedAt={project.updated_at}
          />
          <FinancialsCard
            totalAmount={project.total_amount}
            salePrice={project.sale_price}
            monthlyRecurringAmount={project.monthly_recurring_amount}
            monthlyRecurringDate={project.monthly_recurring_date}
          />
          <ServicesCard services={services} />
          <ProgressCard progress={progress} />
        </div>

        <DescriptionBlock description={project.description} />

        {Array.isArray((project as any)?.quicklinks) && (project as any).quicklinks.length > 0 && (
          <div className="bg-white/5 border border-grey/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-grey/30 flex items-center justify-between">
              <div className="text-white font-medium">Quick Links</div>
              <button
                type="button"
                className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40 text-sm"
                onClick={() => {
                  setQuickLinksDraft([...(project as any).quicklinks]);
                  setQuickLinksOpen(true);
                }}
              >Edit</button>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {(project as any).quicklinks.map((ql: any, idx: number) => (
                <a
                  key={idx}
                  href={ql.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-2 px-3 py-2 rounded border border-white/20 hover:border-white/40 text-white/90 hover:text-white"
                >
                  <span className="truncate min-w-24">{ql.title}</span>
                  <span className="text-aqua group-hover:underline truncate">{ql.link}</span>
                </a>
              ))}
            </div>
          </div>
        )}
        {!Array.isArray((project as any)?.quicklinks) || (project as any).quicklinks.length === 0 ? (
          <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-grey/50 flex items-center justify-between">
              <div className="text-white font-medium">Quick Links</div>
              <button
                type="button"
                className="px-3 py-1.5 rounded border border-white/20 text-white/80 hover:text-white hover:border-white/40 text-sm"
                onClick={() => { setQuickLinksDraft([]); setQuickLinksOpen(true); }}
              >Add</button>
            </div>
            <div className="p-4 text-white/70 text-sm">No quick links yet.</div>
          </div>
        ) : null}

        <TasksTable projectId={id as string} onAddTask={() => setAddTaskOpen(true)} refreshKey={tasksRefreshKey} />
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

      <AddTaskModal
        projectId={id as string}
        open={addTaskOpen}
        onClose={() => setAddTaskOpen(false)}
        onCreated={() => setTasksRefreshKey((k) => k + 1)}
      />

      <QuickLinksModal
        open={quickLinksOpen}
        links={quickLinksDraft}
        submitting={quickLinksSubmitting}
        onClose={() => setQuickLinksOpen(false)}
        onChange={(links: Array<{ title: string; link: string }>) => setQuickLinksDraft(links)}
        onSubmit={async (e: React.FormEvent) => {
          e.preventDefault();
          if (!id) return;
          try {
            setQuickLinksSubmitting(true);
            const updated = await updateProject(id as string, { quicklinks: quickLinksDraft });
            setProject((p: any) => ({ ...(p || {}), ...(updated || {}) }));
            setQuickLinksOpen(false);
          } finally {
            setQuickLinksSubmitting(false);
          }
        }}
      />
    </div>
  );
};

export default ProjectDetailPage;
