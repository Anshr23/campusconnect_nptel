const API_BASE = '/api';

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('cc_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
};

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  getMe: () => request('/auth/me'),

  // Events
  getEvents: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/events${query ? `?${query}` : ''}`);
  },
  getEventById: (id) => request(`/events/${id}`),
  createEvent: (eventData) => request('/events', { method: 'POST', body: JSON.stringify(eventData) }),
  updateEvent: (id, eventData) => request(`/events/${id}`, { method: 'PUT', body: JSON.stringify(eventData) }),
  deleteEvent: (id) => request(`/events/${id}`, { method: 'DELETE' }),
  approveEvent: (id, approvalNotes) => request(`/events/${id}/approve`, {
    method: 'PUT',
    body: JSON.stringify({ approvalNotes })
  }),
  rejectEvent: (id, approvalNotes) => request(`/events/${id}/reject`, {
    method: 'PUT',
    body: JSON.stringify({ approvalNotes })
  }),

  // Registrations
  registerForEvent: (eventId) => request(`/registrations/${eventId}`, { method: 'POST' }),
  getMyRegistrations: () => request('/registrations/my'),
  getEventAttendees: (eventId) => request(`/registrations/event/${eventId}`),
  cancelRegistration: (id) => request(`/registrations/${id}/cancel`, { method: 'PUT' }),
  checkInAttendee: (ticketCode) => request(`/registrations/check-in/${ticketCode}`, { method: 'PUT' }),

  // Analytics
  getAnalytics: () => request('/analytics'),

  // Notifications
  getNotifications: () => request('/notifications'),
  markNotificationRead: (id) => request(`/notifications/${id}/read`, { method: 'PUT' }),
  getEmailOutbox: () => request('/notifications/emails/outbox')
};

