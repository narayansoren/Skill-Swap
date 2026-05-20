import { Link } from 'react-router-dom';
import { MapPin, Star, Wifi, WifiOff } from 'lucide-react';
import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';

const ProfileCard = ({ profile, onRequestSwap }) => {
  const user = profile.userId;
  const teachSkills = profile.canTeachSkills?.slice(0, 3) || [];
  const learnSkills = profile.wantToLearnSkills?.slice(0, 3) || [];

  return (
    <div className="card-hover flex flex-col gap-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Avatar src={user?.avatar} name={user?.name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-white truncate">{user?.name}</h3>
            <div className="flex items-center gap-1 text-amber-400 text-xs flex-shrink-0">
              <Star size={12} className="fill-amber-400" />
              <span>{profile.ratingAverage?.toFixed(1) || '0.0'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            {profile.location && (
              <span className="flex items-center gap-1 text-slate-400 text-xs">
                <MapPin size={11} /> {profile.location}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs">
              {profile.onlineMode ? (
                <><Wifi size={11} className="text-emerald-400" /><span className="text-emerald-400">Online</span></>
              ) : (
                <><WifiOff size={11} className="text-slate-500" /><span className="text-slate-500">Offline</span></>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      {profile.bio && (
        <p className="text-slate-400 text-sm line-clamp-2">{profile.bio}</p>
      )}

      {/* Skills */}
      <div className="space-y-2">
        {teachSkills.length > 0 && (
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Can Teach</p>
            <div className="flex flex-wrap gap-1.5">
              {teachSkills.map((skill) => (
                <Badge key={skill._id} variant="success">{skill.name}</Badge>
              ))}
            </div>
          </div>
        )}
        {learnSkills.length > 0 && (
          <div>
            <p className="text-xs text-slate-500 mb-1.5">Wants to Learn</p>
            <div className="flex flex-wrap gap-1.5">
              {learnSkills.map((skill) => (
                <Badge key={skill._id} variant="primary">{skill.name}</Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-dark-border">
        <Link
          to={`/profile/${user?._id}`}
          className="btn btn-outline flex-1 text-xs py-2"
        >
          View Profile
        </Link>
        {onRequestSwap && (
          <button
            onClick={() => onRequestSwap(profile)}
            className="btn btn-primary flex-1 text-xs py-2"
          >
            Request Swap
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
