// String formatting functions for authentication
export const formatUserName = (firstName: string, lastName: string): string => {
  return `${firstName} ${lastName}`.trim();
};

export const formatUserInitials = (firstName: string, lastName: string): string => {
  const first = firstName?.charAt(0)?.toUpperCase() || '';
  const last = lastName?.charAt(0)?.toUpperCase() || '';
  return `${first}${last}`;
};

export const formatJoinDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const formatEmailMask = (email: string): string => {
  const [username, domain] = email.split('@');
  if (username.length <= 3) return email;
  const masked = username.substring(0, 2) + '*'.repeat(username.length - 2);
  return `${masked}@${domain}`;
};