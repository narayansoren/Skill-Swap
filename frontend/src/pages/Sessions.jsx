import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionApi } from '../services/session.api.js';
import { toast } from 'react-toastify';
import SessionCard from '../components/sessions/SessionCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import Modal from '../components/common/Modal.jsx';
import Button from '../components/common/Button.jsx';
import { extractError } from '../utils/helper.js';
import { Calendar } from 'lucide-react';

export default function Sessions() {
  const [selectedSession, setSelectedSession] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState({ scheduledAt: '', meetingLink: '', sessionNote: '' });
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['sessions', 'mine'],
    queryFn: () => sessionApi.getMine({ limit: 20 }),
  });
  const sessions = data?.data?.data || [];

  const completeMut = useMutation({
    mutationFn: (id) => sessionApi.markComplete(id),
    onSuccess: () => { toast.success('Session marked complete!'); qc.invalidateQueries({ queryKey: ['sessions'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  const updateMut = useMutation({
    mutationFn: (data) => sessionApi.update(selectedSession._id, data),
    onSuccess: () => { toast.success('Session updated!'); setEditModal(false); qc.invalidateQueries({ queryKey: ['sessions'] }); },
    onError: (e) => toast.error(extractError(e)),
  });

  const handleEdit = (session) => {
    setSelectedSession(session);
    setEditData({
      scheduledAt: session.scheduledAt ? new Date(session.scheduledAt).toISOString().slice(0, 16) : '',
      meetingLink: session.meetingLink || '',
      sessionNote: session.sessionNote || '',
    });
    setEditModal(true);
  };

  const upcoming = sessions.filter((s) => s.status === 'upcoming');
  const completed = sessions.filter((s) => s.status === 'completed');

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">My Sessions</h1>
        <p className="page-subtitle">Manage your skill learning sessions</p>
      </div>

      {sessions.length === 0 ? (
        <EmptyState icon={Calendar} title="No sessions yet" description="Accept a swap request to create your first session!" />
      ) : (
        <>
          {upcoming.length > 0 && (
            <div>
              <h2 className="font-semibold text-white mb-3">Upcoming ({upcoming.length})</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcoming.map((s) => (
                  <div key={s._id} className="relative">
                    <SessionCard session={s} onComplete={(id) => completeMut.mutate(id)} />
                    <button
                      onClick={() => handleEdit(s)}
                      className="absolute top-3 right-3 btn btn-outline btn-sm text-xs"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {completed.length > 0 && (
            <div>
              <h2 className="font-semibold text-white mb-3">Completed ({completed.length})</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {completed.map((s) => <SessionCard key={s._id} session={s} />)}
              </div>
            </div>
          )}
        </>
      )}

      {/* Edit Modal */}
      <Modal
        isOpen={editModal}
        onClose={() => setEditModal(false)}
        title="Update Session"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setEditModal(false)}>Cancel</Button>
            <Button variant="primary" loading={updateMut.isPending} onClick={() => updateMut.mutate(editData)}>Save</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Scheduled Date & Time</label>
            <input type="datetime-local" className="input" value={editData.scheduledAt}
              onChange={(e) => setEditData((d) => ({ ...d, scheduledAt: e.target.value }))} />
          </div>
          <div>
            <label className="label">Meeting Link</label>
            <input type="url" className="input" placeholder="https://meet.google.com/..." value={editData.meetingLink}
              onChange={(e) => setEditData((d) => ({ ...d, meetingLink: e.target.value }))} />
          </div>
          <div>
            <label className="label">Session Notes</label>
            <textarea className="input min-h-[80px] resize-none" placeholder="Add notes for this session..."
              value={editData.sessionNote}
              onChange={(e) => setEditData((d) => ({ ...d, sessionNote: e.target.value }))} />
          </div>
        </div>
      </Modal>
    </div>
  );
}
