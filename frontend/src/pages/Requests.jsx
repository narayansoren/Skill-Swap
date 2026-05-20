import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { requestApi } from '../services/request.api.js';
import RequestCard from '../components/requests/RequestCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { CardSkeleton } from '../components/common/SkeletonLoader.jsx';
import { ArrowLeftRight, Send, Inbox } from 'lucide-react';

const tabs = [
  { id: 'mine', label: 'All', icon: ArrowLeftRight },
  { id: 'sent', label: 'Sent', icon: Send },
  { id: 'received', label: 'Received', icon: Inbox },
];

export default function Requests() {
  const [activeTab, setActiveTab] = useState('mine');

  const { data, isLoading } = useQuery({
    queryKey: ['requests', activeTab],
    queryFn: () => {
      if (activeTab === 'sent') return requestApi.getSent();
      if (activeTab === 'received') return requestApi.getReceived();
      return requestApi.getMine();
    },
  });

  const requests = data?.data?.data || [];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Swap Requests</h1>
        <p className="page-subtitle">Manage all your skill exchange requests</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-surface-300 rounded-xl w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === id
                ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : requests.length === 0 ? (
        <EmptyState
          icon={ArrowLeftRight}
          title="No requests found"
          description="Browse users and send your first swap request!"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {requests.map((r) => <RequestCard key={r._id} request={r} />)}
        </div>
      )}
    </div>
  );
}
