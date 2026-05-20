export const getInitials = (name = '') => {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
};

export const getStatusColor = (status) => {
  const map = {
    pending: 'warning',
    accepted: 'success',
    rejected: 'danger',
    cancelled: 'gray',
    completed: 'primary',
    upcoming: 'warning',
    open: 'warning',
    reviewed: 'primary',
    resolved: 'success',
  };
  return map[status] || 'gray';
};

export const getStatusLabel = (status) => {
  return status?.charAt(0).toUpperCase() + status?.slice(1);
};

export const extractError = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    'Something went wrong'
  );
};

export const truncate = (str, max = 80) => {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '...' : str;
};

export const getAvatarUrl = (avatar, name = '') => {
  if (avatar) return avatar;
  const initials = getInitials(name) || 'U';
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=6366f1&color=fff&size=128&bold=true`;
};
