import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import { formatDate } from '../../utils/formatDate.js';
import { Shield, ShieldOff } from 'lucide-react';

const UserTable = ({ users, onBlock, onUnblock }) => {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
            <tr key={user._id}>
              <td>
                <div className="flex items-center gap-2">
                  <Avatar src={user.avatar} name={user.name} size="sm" />
                  <div>
                    <p className="font-medium text-white text-sm">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>
              </td>
              <td>
                <Badge variant={user.role === 'admin' ? 'primary' : 'gray'}>{user.role}</Badge>
              </td>
              <td>
                <Badge variant={user.isBlocked ? 'danger' : 'success'}>
                  {user.isBlocked ? 'Blocked' : 'Active'}
                </Badge>
              </td>
              <td className="text-slate-400 text-xs">{formatDate(user.createdAt)}</td>
              <td>
                {user.isBlocked ? (
                  <Button
                    variant="success"
                    size="sm"
                    icon={Shield}
                    onClick={() => onUnblock(user._id)}
                  >
                    Unblock
                  </Button>
                ) : (
                  <Button
                    variant="danger"
                    size="sm"
                    icon={ShieldOff}
                    onClick={() => onBlock(user._id)}
                  >
                    Block
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
