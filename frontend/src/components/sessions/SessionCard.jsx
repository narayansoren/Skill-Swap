import { Calendar, ExternalLink, CheckCircle } from 'lucide-react';
import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';
import { getStatusColor, getStatusLabel } from '../../utils/helper.js';
import { formatDateTime, timeAgo } from '../../utils/formatDate.js';
import { useAuth } from '../../hooks/useAuth.js';

const SessionCard = ({ session, onComplete }) => {
  const { user } = useAuth();
  const other =
    session.userAId?._id === user?._id ? session.userBId : session.userAId;

  return (
    <div className="card animate-fade-in">
      <div className="flex items-center gap-3 mb-3">
        <Avatar src={other?.avatar} name={other?.name} size="sm" />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-white text-sm">{other?.name}</p>
          <p className="text-xs text-slate-500">{timeAgo(session.createdAt)}</p>
        </div>
        <Badge variant={getStatusColor(session.status)}>{getStatusLabel(session.status)}</Badge>
      </div>

      {session.scheduledAt && (
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
          <Calendar size={12} className="text-primary-400" />
          <span>{formatDateTime(session.scheduledAt)}</span>
        </div>
      )}

      {session.meetingLink && (
        <a
          href={session.meetingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-primary-400 hover:underline mb-2"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink size={11} /> Join Meeting
        </a>
      )}

      {session.sessionNote && (
        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{session.sessionNote}</p>
      )}

      {session.status === 'upcoming' && onComplete && (
        <button
          onClick={() => onComplete(session._id)}
          className="btn btn-success btn-sm mt-3 w-full"
        >
          <CheckCircle size={14} /> Mark Complete
        </button>
      )}
    </div>
  );
};

export default SessionCard;
