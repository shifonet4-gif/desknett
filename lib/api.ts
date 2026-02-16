const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Auth API calls
export const authApi = {
  register: async (email: string, password: string, firstName: string, lastName: string, role: string, companyName?: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, firstName, lastName, role, companyName }),
    });
    return response.json();
  },

  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },
};

// Tickets API calls
export const ticketsApi = {
  getAll: async (clientName?: string) => {
    const url = clientName 
      ? `${API_BASE_URL}/tickets?clientName=${encodeURIComponent(clientName)}`
      : `${API_BASE_URL}/tickets`;
    const response = await fetch(url);
    return response.json();
  },

  create: async (title: string, client: string, region: string, type: string, description: string, hub: string) => {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, client, region, type, description, hub }),
    });
    return response.json();
  },

  updateStatus: async (id: string, status: string) => {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    return response.json();
  },
};

// Jobs API calls
export const jobsApi = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/jobs`);
    return response.json();
  },

  create: async (title: string, company: string, type: string, location: string, rate: string, tags: string[]) => {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, company, type, location, rate, tags }),
    });
    return response.json();
  },
};

// Job Applications API calls
export const jobApplicationsApi = {
  apply: async (jobId: number, userId: string) => {
    const response = await fetch(`${API_BASE_URL}/job-applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobId, userId }),
    });
    return response.json();
  },

  getUserApplications: async (userId: string) => {
    const response = await fetch(`${API_BASE_URL}/job-applications/${userId}`);
    return response.json();
  },
};

// Clients API calls
export const clientsApi = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/clients`);
    return response.json();
  },
};
