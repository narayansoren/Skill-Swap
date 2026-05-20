import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi } from '../services/user.api.js';
import { toast } from 'react-toastify';
import Button from '../components/common/Button.jsx';
import Modal from '../components/common/Modal.jsx';
import { PageLoader } from '../components/common/Loader.jsx';
import { Plus, Search, X } from 'lucide-react';
import { extractError } from '../utils/helper.js';
import { useDebounce } from '../hooks/useDebounce.js';

export default function MySkills() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [addModal, setAddModal] = useState(null); // 'teach' | 'learn'
  const debSearch = useDebounce(search, 300);

  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile', 'me'],
    queryFn: () => userApi.getMyProfile(),
  });
  const profile = profileData?.data?.data;

  const { data: skillsData } = useQuery({
    queryKey: ['skills', debSearch],
    queryFn: () => userApi.getAllSkills({ search: debSearch || undefined, limit: 20 }),
    enabled: !!debSearch || true,
  });

  const skills = skillsData?.data?.data || [];
  const teachSkills = profile?.canTeachSkills || [];
  const learnSkills = profile?.wantToLearnSkills || [];

  const getIds = (arr) => arr.map((s) => s._id || s);

  const updateMut = useMutation({
    mutationFn: (data) => userApi.updateMyProfile(data),
    onSuccess: () => {
      toast.success('Skills updated!');
      qc.invalidateQueries({ queryKey: ['profile'] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const addSkill = (skill, type) => {
    const current = type === 'teach' ? getIds(teachSkills) : getIds(learnSkills);
    if (current.includes(skill._id)) { toast.info('Skill already added'); return; }
    const updated = [...current, skill._id];
    updateMut.mutate(
      type === 'teach'
        ? { canTeachSkills: updated, wantToLearnSkills: getIds(learnSkills) }
        : { canTeachSkills: getIds(teachSkills), wantToLearnSkills: updated }
    );
  };

  const removeSkill = (skill, type) => {
    const current = type === 'teach' ? getIds(teachSkills) : getIds(learnSkills);
    const updated = current.filter((id) => id !== (skill._id || skill));
    updateMut.mutate(
      type === 'teach'
        ? { canTeachSkills: updated, wantToLearnSkills: getIds(learnSkills) }
        : { canTeachSkills: getIds(teachSkills), wantToLearnSkills: updated }
    );
  };

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-5 max-w-3xl animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">My Skills</h1>
        <p className="page-subtitle">Manage what you can teach and what you want to learn</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Can Teach */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white">I Can Teach</h2>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setAddModal('teach')}>Add</Button>
          </div>
          {teachSkills.length === 0 ? (
            <p className="text-slate-500 text-sm">No teaching skills yet. Add some!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {teachSkills.map((s) => (
                <div key={s._id} className="flex items-center gap-1 badge badge-success">
                  {s.name}
                  <button onClick={() => removeSkill(s, 'teach')} className="hover:text-white transition-colors">
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Want to Learn */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white">I Want to Learn</h2>
            <Button variant="primary" size="sm" icon={Plus} onClick={() => setAddModal('learn')}>Add</Button>
          </div>
          {learnSkills.length === 0 ? (
            <p className="text-slate-500 text-sm">No learning goals yet. Add some!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {learnSkills.map((s) => (
                <div key={s._id} className="flex items-center gap-1 badge badge-primary">
                  {s.name}
                  <button onClick={() => removeSkill(s, 'learn')} className="hover:text-white transition-colors">
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Skill Modal */}
      <Modal
        isOpen={!!addModal}
        onClose={() => { setAddModal(null); setSearch(''); }}
        title={addModal === 'teach' ? 'Add Teaching Skill' : 'Add Learning Goal'}
      >
        <div className="space-y-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-9"
            />
          </div>
          <div className="max-h-64 overflow-y-auto space-y-1">
            {skills.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-4">No skills found</p>
            ) : (
              skills.map((s) => (
                <button
                  key={s._id}
                  onClick={() => { addSkill(s, addModal); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-300 text-sm text-slate-300 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>{s.name}</span>
                  <Plus size={14} className="text-primary-400" />
                </button>
              ))
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
