import { Link } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';
import { getStatusColor, getStatusLabel } from '../../utils/helper.js';
import { timeAgo } from '../../utils/formatDate.js';
import { useAuth } from '../../hooks/useAuth.js';

const RequestCard = ({ request }) => {
  const { user } = useAuth();
  const isSender = request.senderId?._id === user?._id || request.senderId === user?._id;
  const other = isSender ? request.receiverId : request.senderId;

  return (
    <Link to={`/requests/${request._id}`} className="card-hover block">
      <div className="flex items-center gap-3 mb-3">
        <Avatar src={other?.avatar} name={other?.name} size="sm" />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-white text-sm truncate">{other?.name}</p>
          <p className="text-xs text-slate-500">{isSender ? 'You sent' : 'You received'} • {timeAgo(request.createdAt)}</p>
        </div>
        <Badge variant={getStatusColor(request.status)}>{getStatusLabel(request.status)}</Badge>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <Badge variant="success">{request.offeredSkillId?.name || 'N/A'}</Badge>
        <ArrowLeftRight size={12} className="text-slate-500 flex-shrink-0" />
        <Badge variant="primary">{request.requestedSkillId?.name || 'N/A'}</Badge>
      </div>

      {request.message && (
        <p className="text-xs text-slate-400 mt-2 line-clamp-1">{request.message}</p>
      )}
    </Link>
  );
};

export default RequestCard;
