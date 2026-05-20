const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export interface Animal {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  description: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  location: string;
}

export interface HealthCheckResponse {
  status: string;
  database: string;
  timestamp: string;
}

export interface RootCheckResponse {
  message: string;
  status: string;
  timestamp: string;
}

export const apiService = {
  async getRoot(): Promise<RootCheckResponse> {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error(`Root smoke check failed: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  async getHealth(): Promise<HealthCheckResponse> {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },

  async getAnimals(): Promise<Animal[]> {
    const response = await fetch(`${API_BASE_URL}/api/Animal/animals`);
    if (!response.ok) {
      throw new Error(`Failed to fetch animals: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }
};
