import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../services/admin.api.js';
import UserTable from '../components/admin/UserTable.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { toast } from 'react-toastify';
import { Users, Search } from 'lucide-react';
import { extractError } from '../utils/helper.js';
import { useDebounce } from '../hooks/useDebounce.js';

export default function AdminUsers() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const debSearch = useDebounce(search, 400);

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'users', debSearch],
    queryFn: () => adminApi.getUsers({ search: debSearch || undefined, limit: 20 }),
  });
  const users = data?.data?.data || [];

  const blockMut = useMutation({
    mutationFn: (id) => adminApi.blockUser(id),
    onSuccess: () => { toast.success('User blocked'); qc.invalidateQueries({ queryKey: ['admin', 'users'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  const unblockMut = useMutation({
    mutationFn: (id) => adminApi.unblockUser(id),
    onSuccess: () => { toast.success('User unblocked'); qc.invalidateQueries({ queryKey: ['admin', 'users'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Manage Users</h1>
        <p className="page-subtitle">View and moderate all platform users</p>
      </div>

      {/* Search */}
      <div className="card flex items-center gap-3">
        <Search size={15} className="text-slate-500 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-slate-300 outline-none text-sm placeholder-slate-500"
        />
      </div>

      {isLoading ? <PageLoader /> : users.length === 0 ? (
        <EmptyState icon={Users} title="No users found" />
      ) : (
        <UserTable
          users={users}
          onBlock={(id) => blockMut.mutate(id)}
          onUnblock={(id) => unblockMut.mutate(id)}
        />
      )}
    </div>
  );
}
