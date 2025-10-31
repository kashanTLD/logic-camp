import React from 'react';
import { formatDate } from './utils';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listTasks, type TaskListItem, type TaskStatus } from '../../../../../shared/api/tasks';

type Props = { projectId: string; onAddTask?: () => void; refreshKey?: number };

const TasksTable: React.FC<Props> = ({ projectId, onAddTask, refreshKey = 0 }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<TaskListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await listTasks({ projectId, page, limit, status, search });
        if (cancelled) return;
        const tasks = res?.data?.tasks || [];
        const pg = res?.data?.pagination || { page: 1, limit: 10, total: 0, pages: 1 };
        setItems(tasks);
        setTotal(pg.total || 0);
        setPages(pg.pages || 1);
      } catch (e: any) {
        if (cancelled) return;
        setError(e?.message || 'Failed to load tasks');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [projectId, page, limit, status, search, refreshKey]);

  useEffect(() => {
    // reset to first page on filter/search change
    setPage(1);
  }, [status, search]);

  const handleRowClick = (t: TaskListItem) => {
    navigate(`/admin/projects/${projectId}/tasks/${t._id}`);
  };

  const statusOptions: Array<{ label: string; value: TaskStatus | '' }> = useMemo(() => ([
    { label: 'All', value: '' },
    { label: 'Todo', value: 'todo' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Review', value: 'review' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
  ]), []);

  return (
    <div className="p-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="text-white font-medium">Tasks</div>
          <div className="flex items-center gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="bg-transparent border border-grey/50 rounded px-3 py-1.5 text-white text-sm outline-none focus:border-aqua/60"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus | '')}
              className="bg-transparent border border-grey/50 rounded px-3 py-1.5 text-white text-sm outline-none focus:border-aqua/60"
            >
              {statusOptions.map((o) => (
                <option key={o.label} value={o.value} className="bg-[#0B0F1A]">{o.label}</option>
              ))}
            </select>
            {onAddTask && (
              <button
                type="button"
                onClick={onAddTask}
                className="px-3 py-1.5 rounded border border-aqua/60 text-aqua"
              >Add Task</button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-white/60 text-sm bg-white/5">
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Service</th>
                <th className="px-4 py-2">Assignee</th>
                <th className="px-4 py-2">Est. Time</th>
                <th className="px-4 py-2">Act. Time</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Completed At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-grey/50">
              {loading && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={8}>Loading tasks...</td></tr>
              )}
              {!loading && error && (
                <tr><td className="px-4 py-6 text-red-400" colSpan={8}>{error}</td></tr>
              )}
              {!loading && !error && items.length === 0 && (
                <tr><td className="px-4 py-6 text-white/60" colSpan={8}>No tasks.</td></tr>
              )}
              {!loading && !error && items.map((t: any, idx: number) => (
                <tr
                  key={t._id}
                  className={`cursor-pointer transition-colors ${idx % 2 ? 'bg-white/2' : ''} hover:bg-white/5`}
                  onClick={() => handleRowClick(t)}
                >
                  <td className="px-4 py-2 text-white">{t.title}</td>
                  <td className="px-4 py-2 text-white/80">{t.project_service_id?.service_id?.name || '-'}</td>
                  <td className="px-4 py-2 text-white/80">{t.tech_employee_id?.name || '-'}</td>
                  <td className="px-4 py-2 text-white/80">{t.est_time ?? '-'}</td>
                  <td className="px-4 py-2 text-white/80">{t.act_time ?? '-'}</td>
                  <td className="px-4 py-2">
                    <span className="inline-flex rounded-full px-2 py-0.5 text-xs bg-aqua/10 text-aqua border border-aqua/30 capitalize">
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-white/60">{formatDate(t.created_at)}</td>
                  <td className="px-4 py-2 text-white/60">{t.completed_at ? formatDate(t.completed_at) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="text-white/60 text-sm">{total} total</div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1.5 rounded border border-grey/50 text-white/80 disabled:opacity-40"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >Prev</button>
            <div className="text-white/80 text-sm">{page} / {pages}</div>
            <button
              className="px-3 py-1.5 rounded border border-grey/50 text-white/80 disabled:opacity-40"
              disabled={page >= pages || loading}
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
            >Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TasksTable;
