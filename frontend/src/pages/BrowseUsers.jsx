import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userApi } from '../services/user.api.js';
import { useDebounce } from '../hooks/useDebounce.js';
import ProfileCard from '../components/profile/ProfileCard.jsx';
import { CardSkeleton } from '../components/common/SkeletonLoader.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Modal from '../components/common/Modal.jsx';
import Button from '../components/common/Button.jsx';
import { Search, Users } from 'lucide-react';
import { requestApi } from '../services/request.api.js';
import { toast } from 'react-toastify';
import { extractError } from '../utils/helper.js';

const AVAILABILITY_OPTIONS = [
  { value: '', label: 'Any Availability' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
  { value: 'mornings', label: 'Mornings' },
  { value: 'evenings', label: 'Evenings' },
  { value: 'flexible', label: 'Flexible' },
];

export default function BrowseUsers() {
  const [search, setSearch] = useState('');
  const [availability, setAvailability] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [swapModal, setSwapModal] = useState(false);
  const [swapData, setSwapData] = useState({ offeredSkillId: '', requestedSkillId: '', message: '' });
  const [sending, setSending] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const { data: skillsData } = useQuery({
    queryKey: ['skills'],
    queryFn: () => userApi.getAllSkills({ limit: 100 }),
  });
  const skills = skillsData?.data?.data || [];

  const { data, isLoading } = useQuery({
    queryKey: ['profiles', debouncedSearch, availability, sortBy],
    queryFn: () => userApi.getAllProfiles({
      search: debouncedSearch || undefined,
      availability: availability || undefined,
      sortBy,
      limit: 12,
    }),
  });
  const profiles = data?.data?.data || [];

  const handleRequestSwap = (profile) => {
    setSelectedProfile(profile);
    setSwapModal(true);
  };

  const handleSendRequest = async () => {
    if (!swapData.offeredSkillId || !swapData.requestedSkillId) {
      toast.error('Please select both skills');
      return;
    }
    setSending(true);
    try {
      await requestApi.create({
        receiverId: selectedProfile.userId._id,
        offeredSkillId: swapData.offeredSkillId,
        requestedSkillId: swapData.requestedSkillId,
        message: swapData.message,
      });
      toast.success('Swap request sent!');
      setSwapModal(false);
      setSwapData({ offeredSkillId: '', requestedSkillId: '', message: '' });
    } catch (err) {
      toast.error(extractError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Browse Skill Partners</h1>
        <p className="page-subtitle">Find people who can teach you and want to learn from you</p>
      </div>

      {/* Filters */}
      <div className="card flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="input w-auto min-w-[160px]"
        >
          {AVAILABILITY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="input w-auto min-w-[140px]"
        >
          <option value="createdAt">Newest First</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : profiles.length === 0 ? (
        <EmptyState icon={Users} title="No users found" description="Try adjusting your search filters" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {profiles.map((profile) => (
            <ProfileCard key={profile._id} profile={profile} onRequestSwap={handleRequestSwap} />
          ))}
        </div>
      )}

      {/* Swap Request Modal */}
      <Modal
        isOpen={swapModal}
        onClose={() => setSwapModal(false)}
        title={`Request Swap with ${selectedProfile?.userId?.name}`}
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setSwapModal(false)}>Cancel</Button>
            <Button variant="primary" loading={sending} onClick={handleSendRequest}>Send Request</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Skill I&apos;ll Offer</label>
            <select
              className="input"
              value={swapData.offeredSkillId}
              onChange={(e) => setSwapData((d) => ({ ...d, offeredSkillId: e.target.value }))}
            >
              <option value="">Select a skill you can teach...</option>
              {skills.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Skill I Want to Learn</label>
            <select
              className="input"
              value={swapData.requestedSkillId}
              onChange={(e) => setSwapData((d) => ({ ...d, requestedSkillId: e.target.value }))}
            >
              <option value="">Select a skill you want to learn...</option>
              {skills.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Message (optional)</label>
            <textarea
              className="input min-h-[80px] resize-none"
              placeholder="Introduce yourself and explain why you'd be a great swap partner..."
              value={swapData.message}
              onChange={(e) => setSwapData((d) => ({ ...d, message: e.target.value }))}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
