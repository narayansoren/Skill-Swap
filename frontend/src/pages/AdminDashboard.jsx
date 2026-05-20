import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../services/admin.api.js';
import StatsCard from '../components/admin/StatsCard.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import { Users, ArrowLeftRight, Calendar, Star, Zap } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#06b6d4', '#f43f5e', '#a3e635'];

const monthName = ({ _id }) => {
  if (!_id) return '';
  const d = new Date(_id.year, _id.month - 1);
  return d.toLocaleString('default', { month: 'short' });
};

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'analytics'],
    queryFn: adminApi.getAnalytics,
  });
  const analytics = data?.data?.data;

  if (isLoading) return <PageLoader />;

  const summary = analytics?.summary || {};
  const topSkills = analytics?.topSkills || [];
  const requestsPerMonth = (analytics?.requestsPerMonth || []).map((d) => ({ month: monthName(d), count: d.count }));
  const newUsersPerMonth = (analytics?.newUsersPerMonth || []).map((d) => ({ month: monthName(d), count: d.count }));
  const mostActive = analytics?.mostActiveUsers || [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Platform overview and analytics</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <StatsCard title="Total Users" value={summary.totalUsers} icon={Users} color="primary" />
        <StatsCard title="Total Requests" value={summary.totalRequests} icon={ArrowLeftRight} color="success" />
        <StatsCard title="Pending" value={summary.pendingRequests} icon={Zap} color="warning" />
        <StatsCard title="Active Sessions" value={summary.activeSessions} icon={Calendar} color="primary" />
        <StatsCard title="Completed" value={summary.completedRequests} icon={ArrowLeftRight} color="success" />
        <StatsCard title="Total Reviews" value={summary.totalReviews} icon={Star} color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Requests per month */}
        <div className="card">
          <h2 className="font-semibold text-white mb-4">Requests per Month</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={requestsPerMonth}>
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Skills pie chart */}
        <div className="card">
          <h2 className="font-semibold text-white mb-4">Top Skills</h2>
          {topSkills.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-8">No data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={topSkills} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name }) => name}>
                  {topSkills.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* New users per month */}
        <div className="card">
          <h2 className="font-semibold text-white mb-4">New Users per Month</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={newUsersPerMonth}>
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }} />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Most Active Users */}
        <div className="card">
          <h2 className="font-semibold text-white mb-4">Most Active Users</h2>
          {mostActive.length === 0 ? (
            <p className="text-slate-500 text-sm">No data yet</p>
          ) : (
            <div className="space-y-2">
              {mostActive.map((u, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-dark">
                  <span className="text-xs font-bold text-slate-500 w-4">#{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.count} requests</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
