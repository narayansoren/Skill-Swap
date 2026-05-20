import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';

export const formatDate = (date, pattern = 'MMM d, yyyy') => {
  if (!date) return 'N/A';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return isValid(d) ? format(d, pattern) : 'Invalid date';
  } catch {
    return 'Invalid date';
  }
};

export const timeAgo = (date) => {
  if (!date) return '';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return isValid(d) ? formatDistanceToNow(d, { addSuffix: true }) : '';
  } catch {
    return '';
  }
};

export const formatDateTime = (date) => formatDate(date, 'MMM d, yyyy \u2022 h:mm a');
