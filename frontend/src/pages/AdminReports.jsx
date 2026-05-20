import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../services/admin.api.js';
import { toast } from 'react-toastify';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Avatar from '../components/common/Avatar.jsx';
import { Flag, CheckCircle } from 'lucide-react';
import { timeAgo } from '../utils/formatDate.js';
import { getStatusColor, getStatusLabel, extractError } from '../utils/helper.js';

export default function AdminReports() {
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'reports', statusFilter],
    queryFn: () => adminApi.getReports({ status: statusFilter || undefined, limit: 20 }),
  });
  const reports = data?.data?.data || [];

  const resolveMut = useMutation({
    mutationFn: (id) => adminApi.resolveReport(id, { status: 'resolved' }),
    onSuccess: () => { toast.success('Report resolved'); qc.invalidateQueries({ queryKey: ['admin', 'reports'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Reports</h1>
        <p className="page-subtitle">Review and resolve user reports</p>
      </div>

      {/* Filter */}
      <div className="card">
        <select
          className="input w-auto"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Reports</option>
          <option value="open">Open</option>
          <option value="reviewed">Reviewed</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {isLoading ? <PageLoader /> : reports.length === 0 ? (
        <EmptyState icon={Flag} title="No reports found" />
      ) : (
        <div className="space-y-3">
          {reports.map((r) => (
            <div key={r._id} className="card">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar src={r.reportedUser?.avatar} name={r.reportedUser?.name} size="sm" />
                  <div>
                    <p className="font-medium text-white text-sm">{r.reportedUser?.name}</p>
                    <p className="text-xs text-slate-500">{r.reportedUser?.email}</p>
                  </div>
                </div>
                <Badge variant={getStatusColor(r.status)}>{getStatusLabel(r.status)}</Badge>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500">Type: </span>
                  <span className="text-slate-300">{r.reportType?.replace('_', ' ')}</span>
                </div>
                <div>
                  <span className="text-slate-500">By: </span>
                  <span className="text-slate-300">{r.reportedBy?.name}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 mt-2 bg-dark p-3 rounded-lg">{r.description}</p>
              <p className="text-xs text-slate-500 mt-2">{timeAgo(r.createdAt)}</p>

              {r.status === 'open' && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-dark-border">
                  <Button
                    variant="success"
                    size="sm"
                    icon={CheckCircle}
                    loading={resolveMut.isPending}
                    onClick={() => resolveMut.mutate(r._id)}
                  >
                    Resolve
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
