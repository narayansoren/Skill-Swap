export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

export const REQUEST_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

export const SESSION_STATUS = {
  UPCOMING: 'upcoming',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const NOTIFICATION_TYPES = {
  REQUEST: 'request',
  ACCEPT: 'accept',
  REJECT: 'reject',
  SESSION: 'session',
  REVIEW: 'review',
  REPORT: 'report',
};

export const REPORT_STATUS = {
  OPEN: 'open',
  REVIEWED: 'reviewed',
  RESOLVED: 'resolved',
};

export const EXPERIENCE_LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];

export const AVAILABILITY = ['weekdays', 'weekends', 'mornings', 'evenings', 'flexible'];

export const REPORT_TYPES = [
  'spam',
  'harassment',
  'fake_profile',
  'inappropriate_content',
  'other',
];
