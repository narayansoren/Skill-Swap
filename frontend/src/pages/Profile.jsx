import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi } from '../services/user.api.js';
import { reviewApi } from '../services/review.api.js';
import { useAuth } from '../hooks/useAuth.js';
import { toast } from 'react-toastify';
import Avatar from '../components/common/Avatar.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import StarRating from '../components/common/StarRating.jsx';
import Modal from '../components/common/Modal.jsx';
import Input from '../components/common/Input.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import { MapPin, Globe, Code2, BriefcaseBusiness, MessageCircle, Wifi, WifiOff, Star, Edit3 } from 'lucide-react';
import { timeAgo } from '../utils/formatDate.js';
import { extractError } from '../utils/helper.js';
import { EXPERIENCE_LEVELS } from '../utils/constants.js';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const editSchema = z.object({
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  experienceLevel: z.string().optional(),
  onlineMode: z.boolean().optional(),
});

export default function Profile() {
  const { userId } = useParams();
  const { user } = useAuth();
  const qc = useQueryClient();
  const isOwn = !userId || userId === user?._id;
  const [editModal, setEditModal] = useState(false);

  // Fetch profile
  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile', userId || user?._id],
    queryFn: () => isOwn ? userApi.getMyProfile() : userApi.getProfileByUserId(userId),
    enabled: !!user,
  });
  const profile = profileData?.data?.data;

  // Fetch reviews
  const { data: reviewsData } = useQuery({
    queryKey: ['reviews', userId || user?._id],
    queryFn: () => reviewApi.getForUser(userId || user?._id),
    enabled: !!(userId || user?._id),
  });
  const reviews = reviewsData?.data?.data || [];

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(editSchema),
    values: profile ? {
      bio: profile.bio || '',
      location: profile.location || '',
      experienceLevel: profile.experienceLevel || 'beginner',
      onlineMode: profile.onlineMode ?? true,
    } : {},
  });

  const updateMut = useMutation({
    mutationFn: (data) => userApi.updateMyProfile(data),
    onSuccess: () => {
      toast.success('Profile updated!');
      qc.invalidateQueries({ queryKey: ['profile'] });
      setEditModal(false);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  if (isLoading) return <PageLoader />;
  if (!profile) return <div className="text-slate-400">Profile not found.</div>;

  const displayUser = profile.userId || user;

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-5">
          <Avatar src={displayUser?.avatar} name={displayUser?.name} size="xl" />
          <div className="flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-white">{displayUser?.name}</h1>
                <p className="text-slate-400 text-sm">{displayUser?.email}</p>
              </div>
              {isOwn && (
                <Button variant="outline" size="sm" icon={Edit3} onClick={() => setEditModal(true)}>
                  Edit
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3">
              <div className="flex items-center gap-1.5 text-amber-400 text-sm">
                <Star size={14} className="fill-amber-400" />
                <span className="font-semibold">{profile.ratingAverage?.toFixed(1) || '0.0'}</span>
                <span className="text-slate-500">({profile.totalRatings} reviews)</span>
              </div>
              {profile.location && (
                <span className="flex items-center gap-1 text-slate-400 text-sm">
                  <MapPin size={13} /> {profile.location}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm">
                {profile.onlineMode ? (
                  <><Wifi size={13} className="text-emerald-400" /><span className="text-emerald-400">Online</span></>
                ) : (
                  <><WifiOff size={13} className="text-slate-500" /><span className="text-slate-500">Offline</span></>
                )}
              </span>
              <Badge variant="gray">{profile.experienceLevel}</Badge>
            </div>

            {profile.bio && (
              <p className="text-slate-300 text-sm mt-3">{profile.bio}</p>
            )}

            {/* Social links */}
            <div className="flex items-center gap-2 mt-3">
              {profile.socialLinks?.github && (
                <a href={profile.socialLinks.github} target="_blank" rel="noreferrer"
                  className="p-1.5 rounded-lg bg-surface-300 text-slate-400 hover:text-white transition-colors">
                  <Code2 size={15} />
                </a>
              )}
              {profile.socialLinks?.linkedin && (
                <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer"
                  className="p-1.5 rounded-lg bg-surface-300 text-slate-400 hover:text-white transition-colors">
                  <BriefcaseBusiness size={15} />
                </a>
              )}
              {profile.socialLinks?.twitter && (
                <a href={profile.socialLinks.twitter} target="_blank" rel="noreferrer"
                  className="p-1.5 rounded-lg bg-surface-300 text-slate-400 hover:text-white transition-colors">
                  <MessageCircle size={15} />
                </a>
              )}
              {profile.socialLinks?.website && (
                <a href={profile.socialLinks.website} target="_blank" rel="noreferrer"
                  className="p-1.5 rounded-lg bg-surface-300 text-slate-400 hover:text-white transition-colors">
                  <Globe size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold text-white mb-3">Can Teach</h2>
          {profile.canTeachSkills?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.canTeachSkills.map((s) => (
                <Badge key={s._id} variant="success">{s.name}</Badge>
              ))}
            </div>
          ) : <p className="text-slate-500 text-sm">No skills added yet</p>}
        </div>
        <div className="card">
          <h2 className="font-semibold text-white mb-3">Wants to Learn</h2>
          {profile.wantToLearnSkills?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.wantToLearnSkills.map((s) => (
                <Badge key={s._id} variant="primary">{s.name}</Badge>
              ))}
            </div>
          ) : <p className="text-slate-500 text-sm">No skills added yet</p>}
        </div>
      </div>

      {/* Availability */}
      <div className="card">
        <h2 className="font-semibold text-white mb-3">Availability</h2>
        <div className="flex flex-wrap gap-2">
          {profile.availability?.length > 0
            ? profile.availability.map((a) => <Badge key={a} variant="warning">{a}</Badge>)
            : <p className="text-slate-500 text-sm">Not specified</p>}
        </div>
      </div>

      {/* Reviews */}
      <div className="card">
        <h2 className="font-semibold text-white mb-4">Reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <p className="text-slate-500 text-sm">No reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r._id} className="p-3 bg-dark rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar src={r.reviewerId?.avatar} name={r.reviewerId?.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-white">{r.reviewerId?.name}</p>
                    <p className="text-xs text-slate-500">{timeAgo(r.createdAt)}</p>
                  </div>
                  <StarRating rating={r.rating} size={13} className="ml-auto" />
                </div>
                {r.feedback && <p className="text-sm text-slate-300">{r.feedback}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Profile"
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setEditModal(false)}>Cancel</Button>
            <Button variant="primary" loading={updateMut.isPending}
              onClick={handleSubmit((d) => updateMut.mutate(d))}>Save Changes</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Bio</label>
            <textarea className="input min-h-[80px] resize-none" {...register('bio')} placeholder="Tell us about yourself..." />
          </div>
          <Input label="Location" placeholder="City, Country" {...register('location')} />
          <div>
            <label className="label">Experience Level</label>
            <select className="input" {...register('experienceLevel')}>
              {EXPERIENCE_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="onlineMode" {...register('onlineMode')} className="w-4 h-4 accent-primary-500" />
            <label htmlFor="onlineMode" className="text-sm text-slate-300">Available for online sessions</label>
          </div>
        </div>
      </Modal>
    </div>
  );
}
