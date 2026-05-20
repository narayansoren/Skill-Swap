import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewApi } from '../services/review.api.js';
import { sessionApi } from '../services/session.api.js';
import { useAuth } from '../hooks/useAuth.js';
import { toast } from 'react-toastify';
import Avatar from '../components/common/Avatar.jsx';
import Button from '../components/common/Button.jsx';
import StarRating from '../components/common/StarRating.jsx';
import Modal from '../components/common/Modal.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import { Star, Plus, Trash2 } from 'lucide-react';
import { timeAgo } from '../utils/formatDate.js';
import { extractError } from '../utils/helper.js';

export default function Reviews() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [addModal, setAddModal] = useState(false);
  const [reviewData, setReviewData] = useState({ sessionId: '', reviewedUserId: '', rating: 5, feedback: '' });

  const { data, isLoading } = useQuery({
    queryKey: ['reviews', 'me'],
    queryFn: () => reviewApi.getMyReviews(),
  });
  const reviews = data?.data?.data || [];

  const { data: sessionsData } = useQuery({
    queryKey: ['sessions', 'completed'],
    queryFn: () => sessionApi.getMine({ limit: 20 }),
  });
  const completedSessions = (sessionsData?.data?.data || []).filter((s) => s.status === 'completed');

  const createMut = useMutation({
    mutationFn: (d) => reviewApi.create(d),
    onSuccess: () => { toast.success('Review submitted!'); qc.invalidateQueries({ queryKey: ['reviews'] }); setAddModal(false); },
    onError: (e) => toast.error(extractError(e)),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => reviewApi.delete(id),
    onSuccess: () => { toast.success('Review deleted'); qc.invalidateQueries({ queryKey: ['reviews'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  const handleSessionSelect = (sessionId) => {
    const session = completedSessions.find((s) => s._id === sessionId);
    if (!session) return;
    const other = session.userAId?._id === user?._id ? session.userBId : session.userAId;
    setReviewData((d) => ({ ...d, sessionId, reviewedUserId: other?._id || '' }));
  };

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5 max-w-2xl animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Reviews</h1>
          <p className="page-subtitle">Reviews you&apos;ve received from skill partners</p>
        </div>
        {completedSessions.length > 0 && (
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setAddModal(true)}>Leave Review</Button>
        )}
      </div>

      {reviews.length === 0 ? (
        <EmptyState icon={Star} title="No reviews yet" description="Complete a session to start receiving reviews from your skill partners." />
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r._id} className="card">
              <div className="flex items-start gap-3">
                <Avatar src={r.reviewerId?.avatar} name={r.reviewerId?.name} size="sm" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white text-sm">{r.reviewerId?.name}</p>
                    <div className="flex items-center gap-2">
                      <StarRating rating={r.rating} size={13} />
                      <button onClick={() => deleteMut.mutate(r._id)}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{timeAgo(r.createdAt)}</p>
                  {r.feedback && <p className="text-sm text-slate-300 mt-2">{r.feedback}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leave Review Modal */}
      <Modal isOpen={addModal} onClose={() => setAddModal(false)} title="Leave a Review"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setAddModal(false)}>Cancel</Button>
            <Button variant="primary" loading={createMut.isPending}
              onClick={() => createMut.mutate(reviewData)}>Submit Review</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Select Session</label>
            <select className="input" value={reviewData.sessionId}
              onChange={(e) => handleSessionSelect(e.target.value)}>
              <option value="">Choose a completed session...</option>
              {completedSessions.map((s) => {
                const other = s.userAId?._id === user?._id ? s.userBId : s.userAId;
                return <option key={s._id} value={s._id}>Session with {other?.name}</option>;
              })}
            </select>
          </div>
          <div>
            <label className="label">Rating</label>
            <StarRating
              rating={reviewData.rating}
              size={24}
              interactive
              onChange={(r) => setReviewData((d) => ({ ...d, rating: r }))}
            />
          </div>
          <div>
            <label className="label">Feedback (optional)</label>
            <textarea className="input min-h-[80px] resize-none" placeholder="Share your experience..."
              value={reviewData.feedback}
              onChange={(e) => setReviewData((d) => ({ ...d, feedback: e.target.value }))} />
          </div>
        </div>
      </Modal>
    </div>
  );
}
