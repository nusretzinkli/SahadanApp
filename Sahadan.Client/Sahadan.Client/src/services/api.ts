import { ApiResponse, League, Team, Player, RawPlayer } from '../types';

const API_BASE_URL = 'https://localhost:7099/api';

async function apiRequest<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: ApiResponse<T> = await response.json();
    if (!data.success) {
      throw new Error(data.message || 'API request failed');
    }
    return data.data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

export const leagueApi = {
  getAll: (): Promise<League[]> => apiRequest<League[]>('/League/get-all'),
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/League/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error('Failed to delete league');
    }
  },
};

export const teamApi = {
  getAll: (): Promise<Team[]> => apiRequest<Team[]>('/Team/get-all'),
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/Team/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error('Failed to delete team');
    }
  },
};

export const playerApi = {
  getAll: (): Promise<RawPlayer[]> => apiRequest<RawPlayer[]>('/Player'),
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/Player/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error('Failed to delete player');
    }
  },
};

export const searchApi = {
  search: (query: string, filter: 'league' | 'team' | 'player'): Promise<any[]> => {
    return Promise.resolve([]); // Placeholder for global search
  }
}; 