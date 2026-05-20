import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '../services/notification.api.js';
import { toast } from 'react-toastify';
import { PageLoader } from '../components/common/Loader.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Button from '../components/common/Button.jsx';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { timeAgo } from '../utils/formatDate.js';
import { extractError } from '../utils/helper.js';

const typeColors = {
  request: 'bg-primary-500/20 text-primary-400',
  accept: 'bg-emerald-500/20 text-emerald-400',
  reject: 'bg-rose-500/20 text-rose-400',
  session: 'bg-amber-500/20 text-amber-400',
  review: 'bg-violet-500/20 text-violet-400',
  report: 'bg-red-500/20 text-red-400',
};

export default function Notifications() {
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.getAll({ limit: 50 }),
  });
  const notifications = data?.data?.data || [];
  const unread = data?.data?.meta?.unreadCount || 0;

  const markAllMut = useMutation({
    mutationFn: notificationApi.markAllRead,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const markReadMut = useMutation({
    mutationFn: (id) => notificationApi.markRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => notificationApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
    onError: (e) => toast.error(extractError(e)),
  });

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5 max-w-2xl animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Notifications</h1>
          {unread > 0 && <p className="page-subtitle">{unread} unread</p>}
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" icon={CheckCheck}
            loading={markAllMut.isPending}
            onClick={() => markAllMut.mutate()}>
            Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" description="You're all caught up!" />
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`card flex items-start gap-3 py-3 cursor-pointer transition-all ${
                !n.isRead ? 'border-primary-500/30 bg-primary-500/5' : ''
              }`}
              onClick={() => !n.isRead && markReadMut.mutate(n._id)}
            >
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                typeColors[n.type] || 'bg-slate-700 text-slate-400'
              }`}>
                {n.type[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{n.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                <p className="text-xs text-slate-600 mt-1">{timeAgo(n.createdAt)}</p>
              </div>
              <div className="flex items-center gap-1">
                {!n.isRead && (
                  <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); deleteMut.mutate(n._id); }}
                  className="p-1 rounded hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
