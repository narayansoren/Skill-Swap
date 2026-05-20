import { useAuth } from '../hooks/useAuth.js';
import { useQuery } from '@tanstack/react-query';
import { requestApi } from '../services/request.api.js';
import { sessionApi } from '../services/session.api.js';
import { notificationApi } from '../services/notification.api.js';
import { ArrowLeftRight, Calendar, Bell, Users, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageLoader } from '../components/common/Loader.jsx';
import RequestCard from '../components/requests/RequestCard.jsx';
import Avatar from '../components/common/Avatar.jsx';

const StatBox = ({ label, value, icon: Icon, color, to }) => (
  <Link to={to} className="card hover:border-primary-500/40 transition-colors block">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400 mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">{value ?? 0}</p>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={20} />
      </div>
    </div>
  </Link>
);

export default function Dashboard() {
  const { user } = useAuth();

  const { data: requestsData, isLoading: rLoading } = useQuery({
    queryKey: ['requests', 'mine', 1],
    queryFn: () => requestApi.getMine({ limit: 5 }),
  });

  const { data: sessionsData } = useQuery({
    queryKey: ['sessions', 'mine', 1],
    queryFn: () => sessionApi.getMine({ limit: 3 }),
  });

  const { data: notifData } = useQuery({
    queryKey: ['notifications', 'all', 1],
    queryFn: () => notificationApi.getAll({ limit: 5 }),
  });

  const requests = requestsData?.data?.data || [];
  const sessions = sessionsData?.data?.data || [];
  const notifications = notifData?.data?.data || [];
  const unreadCount = notifData?.data?.meta?.unreadCount || 0;

  const pending = requests.filter((r) => r.status === 'pending').length;
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-center gap-4">
        <Avatar src={user?.avatar} name={user?.name} size="lg" />
        <div>
          <h1 className="text-2xl font-bold text-white">Hello, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-slate-400 text-sm mt-0.5">Let&apos;s continue your skill journey</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatBox label="Total Requests" value={requests.length} icon={ArrowLeftRight}
          color="text-primary-400 bg-primary-500/10" to="/requests" />
        <StatBox label="Pending" value={pending} icon={Zap}
          color="text-amber-400 bg-amber-500/10" to="/requests" />
        <StatBox label="Active Sessions" value={sessions.filter(s => s.status === 'upcoming').length}
          icon={Calendar} color="text-emerald-400 bg-emerald-500/10" to="/sessions" />
        <StatBox label="Unread Alerts" value={unreadCount} icon={Bell}
          color="text-violet-400 bg-violet-500/10" to="/notifications" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Requests */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white">Recent Requests</h2>
            <Link to="/requests" className="text-primary-400 text-xs hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          {rLoading ? <PageLoader /> : requests.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-slate-400 text-sm">No requests yet.</p>
              <Link to="/browse" className="btn btn-primary btn-sm mt-3 inline-flex">Browse Users</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {requests.slice(0, 4).map((r) => <RequestCard key={r._id} request={r} />)}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white">Recent Notifications</h2>
            <Link to="/notifications" className="text-primary-400 text-xs hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          {notifications.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-slate-400 text-sm">You&apos;re all caught up!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {notifications.map((n) => (
                <div key={n._id} className={`card py-3 px-4 ${ !n.isRead ? 'border-primary-500/30 bg-primary-500/5' : '' }`}>
                  <p className="text-sm font-medium text-white">{n.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="font-semibold text-white mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/browse" className="btn btn-primary btn-sm"><Users size={14} /> Browse Users</Link>
          <Link to="/skills" className="btn btn-secondary btn-sm"><Zap size={14} /> Manage Skills</Link>
          <Link to="/sessions" className="btn btn-secondary btn-sm"><Calendar size={14} /> My Sessions</Link>
        </div>
      </div>
    </div>
  );
}
