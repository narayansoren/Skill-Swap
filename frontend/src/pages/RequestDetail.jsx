import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { requestApi } from '../services/request.api.js';
import { useAuth } from '../hooks/useAuth.js';
import { toast } from 'react-toastify';
import Avatar from '../components/common/Avatar.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import { getStatusColor, getStatusLabel, extractError } from '../utils/helper.js';
import { timeAgo } from '../utils/formatDate.js';
import { ArrowLeftRight, CheckCircle, XCircle, XOctagon, ArrowLeft } from 'lucide-react';

export default function RequestDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['request', id],
    queryFn: () => requestApi.getById(id),
  });
  const request = data?.data?.data;

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['request', id] });
    qc.invalidateQueries({ queryKey: ['requests'] });
  };

  const acceptMut = useMutation({
    mutationFn: () => requestApi.accept(id),
    onSuccess: () => { toast.success('Request accepted! Session created.'); invalidate(); },
    onError: (e) => toast.error(extractError(e)),
  });
  const rejectMut = useMutation({
    mutationFn: () => requestApi.reject(id),
    onSuccess: () => { toast.success('Request rejected.'); invalidate(); },
    onError: (e) => toast.error(extractError(e)),
  });
  const cancelMut = useMutation({
    mutationFn: () => requestApi.cancel(id),
    onSuccess: () => { toast.success('Request cancelled.'); invalidate(); },
    onError: (e) => toast.error(extractError(e)),
  });

  if (isLoading) return <PageLoader />;
  if (!request) return <div className="text-slate-400">Request not found.</div>;

  const isSender = request.senderId?._id === user?._id;
  const isReceiver = request.receiverId?._id === user?._id;
  const isPending = request.status === 'pending';

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      <button onClick={() => navigate(-1)} className="btn btn-outline btn-sm">
        <ArrowLeft size={14} /> Back
      </button>

      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-xl font-bold text-white">Swap Request</h1>
          <Badge variant={getStatusColor(request.status)} className="text-sm px-3 py-1">
            {getStatusLabel(request.status)}
          </Badge>
        </div>

        {/* Participants */}
        <div className="flex items-center gap-4 p-4 bg-dark rounded-xl mb-5">
          <div className="flex flex-col items-center gap-1">
            <Avatar src={request.senderId?.avatar} name={request.senderId?.name} size="lg" />
            <p className="text-xs text-slate-400">{request.senderId?.name}</p>
            <span className="text-[10px] badge-gray">Sender</span>
          </div>
          <div className="flex-1 flex flex-col items-center gap-2">
            <ArrowLeftRight size={22} className="text-primary-400" />
            <div className="flex flex-col items-center gap-1">
              <Badge variant="success">{request.offeredSkillId?.name}</Badge>
              <span className="text-xs text-slate-500">for</span>
              <Badge variant="primary">{request.requestedSkillId?.name}</Badge>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Avatar src={request.receiverId?.avatar} name={request.receiverId?.name} size="lg" />
            <p className="text-xs text-slate-400">{request.receiverId?.name}</p>
            <span className="text-[10px] badge-gray">Receiver</span>
          </div>
        </div>

        {request.message && (
          <div className="mb-4">
            <p className="text-xs text-slate-500 mb-1">Message</p>
            <p className="text-sm text-slate-300 bg-dark p-3 rounded-xl">{request.message}</p>
          </div>
        )}

        <p className="text-xs text-slate-500">Sent {timeAgo(request.createdAt)}</p>

        {/* Actions */}
        {isPending && (
          <div className="flex gap-3 mt-5 pt-4 border-t border-dark-border">
            {isReceiver && (
              <>
                <Button
                  variant="success"
                  icon={CheckCircle}
                  loading={acceptMut.isPending}
                  onClick={() => acceptMut.mutate()}
                  className="flex-1"
                >
                  Accept
                </Button>
                <Button
                  variant="danger"
                  icon={XCircle}
                  loading={rejectMut.isPending}
                  onClick={() => rejectMut.mutate()}
                  className="flex-1"
                >
                  Reject
                </Button>
              </>
            )}
            {isSender && (
              <Button
                variant="danger"
                icon={XOctagon}
                loading={cancelMut.isPending}
                onClick={() => cancelMut.mutate()}
                className="flex-1"
              >
                Cancel Request
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
