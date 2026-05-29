const API_BASE = '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Erreur serveur');
  }
  return res.json();
}

import type { BloodType, Donor, EmergencyCall } from './types';

export type DonorDTO = Donor;
export type EmergencyDTO = EmergencyCall;

export const api = {
  getDonors: () => request<DonorDTO[]>('/donors'),

  createDonor: (data: { name: string; bloodType: string; wilayaCode: string; phone: string; notes?: string }) =>
    request<DonorDTO>('/donors', { method: 'POST', body: JSON.stringify(data) }),

  getEmergencies: () => request<EmergencyDTO[]>('/emergencies'),

  createEmergency: (data: {
    hospital: string; location?: string; wilayaCode: string; bloodType: string;
    contactPhone: string; patientName?: string; description: string; unitsNeeded: number;
  }) => request<EmergencyDTO>('/emergencies', { method: 'POST', body: JSON.stringify(data) }),

  incrementEmergency: (id: string) =>
    request<EmergencyDTO>(`/emergencies/${id}/increment`, { method: 'PATCH' }),

  getSubdivisions: () =>
    request<Record<string, { name: string; dairas: Record<string, string[]> }>>('/subdivisions'),
};
