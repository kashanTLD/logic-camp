import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { addTime, assignTask, completeTask, deleteTask, getTask, updateTask, type TaskDetail, type TaskStatus } from '../../../../shared/api/tasks';
import { formatDate } from './projectDetailPageComponents/utils';
import AssignTaskModal from './modals/AssignTaskModal';
import AddTimeModal from './modals/AddTimeModal';
import EditTaskModal from './modals/EditTaskModal';

const TaskDetailPage: React.FC = () => {
  const { projectId, taskId } = useParams<{ projectId: string; taskId: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [task, setTask] = useState<TaskDetail | null>(null);

  // Modal state
  const [assignOpen, setAssignOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  

  const load = async () => {
    if (!taskId) return;
    setLoading(true);
    setError(null);
    try {
      const t = await getTask(taskId);
      setTask(t);
    } catch (e: any) {
      setError(e?.message || 'Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [taskId]);

  const onComplete = async () => {
    if (!taskId) return;
    try {
      await completeTask(taskId);
      toast.success('Task marked complete');
      await load();
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to complete task';
      toast.error(msg);
    }
  };

  const handleAssign = async (techId: string) => {
    if (!taskId) return;
    await assignTask(taskId, techId);
    toast.success('Task assigned');
    await load();
  };

  const handleAddTime = async (hours: number) => {
    if (!taskId) return;
    await addTime(taskId, hours);
    toast.success('Time added');
    await load();
  };

  const handleEditSave = async (payload: { title: string; description?: string; comments?: string; status: TaskStatus; est_time?: number; }) => {
    if (!taskId) return;
    await updateTask(taskId, payload);
    toast.success('Task updated');
    await load();
  };

  const onDelete = async () => {
    if (!taskId || !projectId) return;
    const ok = window.confirm('Delete this task?');
    if (!ok) return;
    try {
      await deleteTask(taskId);
      toast.success('Task deleted');
      navigate(`/admin/projects/${projectId}`);
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Failed to delete task';
      toast.error(msg);
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="bg-grey/80 rounded-lg border border-grey/50 p-6 text-white">Loading task...</div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="p-4">
        <div className="bg-grey/80 rounded-lg border border-grey/50 p-6 text-red-400">{error || 'Task not found'}</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="bg-grey/80 rounded-lg border border-grey/50 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-grey/50">
          <div className="text-white text-lg font-semibold">Task Details</div>
          {projectId && (
            <Link to={`/admin/projects/${projectId}`} className="text-aqua hover:underline text-sm">Back to Project</Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Title</div>
            <div className="text-white">{task.title}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Status</div>
            <span className="inline-flex rounded-full px-2 py-0.5 text-xs bg-aqua/10 text-aqua border border-aqua/30 capitalize">{task.status}</span>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Service</div>
            <div className="text-white">{(task as any)?.project_service_id?.service_id?.name || '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Assignee</div>
            <div className="text-white">{(task as any)?.tech_employee_id?.name || '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Est. Time (hrs)</div>
            <div className="text-white">{task.est_time ?? '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Act. Time (hrs)</div>
            <div className="text-white">{task.act_time ?? '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50 md:col-span-2">
            <div className="text-white/60 text-sm mb-1">Description</div>
            <div className="text-white whitespace-pre-wrap">{(task as any).description || '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50 md:col-span-2">
            <div className="text-white/60 text-sm mb-1">Comments</div>
            <div className="text-white whitespace-pre-wrap">{(task as any).comments || '-'}</div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Created</div>
            <div className="text-white/80">{formatDate((task as any).created_at as any)}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 border border-grey/50">
            <div className="text-white/60 text-sm mb-1">Completed At</div>
            <div className="text-white/80">{task.completed_at ? formatDate(task.completed_at as any) : '-'}</div>
          </div>
        </div>

        <div className="p-4 flex flex-wrap gap-2 border-t border-grey/50">
          <button onClick={() => setEditOpen(true)} className="px-3 py-1.5 rounded border border-grey/50 text-white/80">Edit</button>
          <button onClick={() => setAssignOpen(true)} className="px-3 py-1.5 rounded border border-grey/50 text-white/80">Assign</button>
          <button onClick={() => setTimeOpen(true)} className="px-3 py-1.5 rounded border border-grey/50 text-white/80">Add Act. time</button>
          <button onClick={onComplete} className="px-3 py-1.5 rounded border border-green-500/60 text-green-400">Mark Complete</button>
          <button onClick={onDelete} className="px-3 py-1.5 rounded border border-red-500/60 text-red-400">Delete</button>
        </div>
      </div>

      {/* Modals */}
      <AssignTaskModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        onAssign={async (id) => { await handleAssign(id); }}
        currentAssigneeId={(task as any)?.tech_employee_id?._id}
      />
      <AddTimeModal
        open={timeOpen}
        onClose={() => setTimeOpen(false)}
        onSubmit={async (h) => { await handleAddTime(h); }}
      />
      <EditTaskModal
        open={editOpen}
        task={task}
        onClose={() => setEditOpen(false)}
        onSave={async (payload) => { await handleEditSave(payload); }}
      />
    </div>
  );
};

export default TaskDetailPage;
