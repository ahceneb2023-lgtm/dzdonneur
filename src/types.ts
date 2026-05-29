/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type ContactHours = '8h-17h' | '7h-22h' | '24h/24';
export type ContactMethod = 'appel' | 'sms' | 'les deux';

export interface Donor {
  id: string;
  name: string;
  bloodType: BloodType;
  wilayaCode: string; // e.g. "16"
  daira?: string;
  commune?: string;
  phone: string;
  contactHours?: ContactHours;
  contactMethod?: ContactMethod;
  lastDonationDate?: string;
  isAvailable: boolean;
  notes?: string;
}

export interface EmergencyCall {
  id: string;
  hospital: string;
  location: string; // e.g. "Mustapha Bacha", "CHU de Bab El Oued"
  wilayaCode: string;
  bloodType: BloodType;
  contactPhone: string;
  patientName?: string;
  description: string;
  createdAt: string;
  unitsNeeded: number;
  unitsGathered: number;
}

export interface Wilaya {
  code: string;
  name: string;
  region: 'Centre' | 'Est' | 'Ouest' | 'Sud';
}
