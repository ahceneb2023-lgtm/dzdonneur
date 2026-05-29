/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Wilaya, Donor, EmergencyCall, BloodType } from './types';

export const WILAYAS: Wilaya[] = [
  { code: '01', name: 'Adrar', region: 'Sud' },
  { code: '02', name: 'Chlef', region: 'Ouest' },
  { code: '03', name: 'Laghouat', region: 'Sud' },
  { code: '04', name: 'Oum El Bouaghi', region: 'Est' },
  { code: '05', name: 'Batna', region: 'Est' },
  { code: '06', name: 'Béjaïa', region: 'Centre' },
  { code: '07', name: 'Biskra', region: 'Sud' },
  { code: '08', name: 'Béchar', region: 'Sud' },
  { code: '09', name: 'Blida', region: 'Centre' },
  { code: '10', name: 'Bouira', region: 'Centre' },
  { code: '11', name: 'Tamanrasset', region: 'Sud' },
  { code: '12', name: 'Tébessa', region: 'Est' },
  { code: '13', name: 'Tlemcen', region: 'Ouest' },
  { code: '14', name: 'Tiaret', region: 'Ouest' },
  { code: '15', name: 'Tizi Ouzou', region: 'Centre' },
  { code: '16', name: 'Alger', region: 'Centre' },
  { code: '17', name: 'Djelfa', region: 'Centre' },
  { code: '18', name: 'Jijel', region: 'Est' },
  { code: '19', name: 'Sétif', region: 'Est' },
  { code: '20', name: 'Saïda', region: 'Ouest' },
  { code: '21', name: 'Skikda', region: 'Est' },
  { code: '22', name: 'Sidi Bel Abbès', region: 'Ouest' },
  { code: '23', name: 'Annaba', region: 'Est' },
  { code: '24', name: 'Guelma', region: 'Est' },
  { code: '25', name: 'Constantine', region: 'Est' },
  { code: '26', name: 'Médéa', region: 'Centre' },
  { code: '27', name: 'Mostaganem', region: 'Ouest' },
  { code: '28', name: 'M\'Sila', region: 'Centre' },
  { code: '29', name: 'Mascara', region: 'Ouest' },
  { code: '30', name: 'Ouargla', region: 'Sud' },
  { code: '31', name: 'Oran', region: 'Ouest' },
  { code: '32', name: 'El Bayadh', region: 'Ouest' },
  { code: '33', name: 'Illizi', region: 'Sud' },
  { code: '34', name: 'Bordj Bou Arréridj', region: 'Est' },
  { code: '35', name: 'Boumerdès', region: 'Centre' },
  { code: '36', name: 'El Tarf', region: 'Est' },
  { code: '37', name: 'Tindouf', region: 'Sud' },
  { code: '38', name: 'Tissemsilt', region: 'Ouest' },
  { code: '39', name: 'El Oued', region: 'Sud' },
  { code: '40', name: 'Khenchela', region: 'Est' },
  { code: '41', name: 'Souk Ahras', region: 'Est' },
  { code: '42', name: 'Tipaza', region: 'Centre' },
  { code: '43', name: 'Mila', region: 'Est' },
  { code: '44', name: 'Aïn Defla', region: 'Centre' },
  { code: '45', name: 'Naâma', region: 'Ouest' },
  { code: '46', name: 'Aïn Témouchent', region: 'Ouest' },
  { code: '47', name: 'Ghardaïa', region: 'Sud' },
  { code: '48', name: 'Relizane', region: 'Ouest' },
  { code: '49', name: 'El M\'Ghair', region: 'Sud' },
  { code: '50', name: 'El Meniaa', region: 'Sud' },
  { code: '51', name: 'Ouled Djellal', region: 'Sud' },
  { code: '52', name: 'Bordj Baji Mokhtar', region: 'Sud' },
  { code: '53', name: 'Béni Abbès', region: 'Sud' },
  { code: '54', name: 'Timimoun', region: 'Sud' },
  { code: '55', name: 'Touggourt', region: 'Sud' },
  { code: '56', name: 'Djanet', region: 'Sud' },
  { code: '57', name: 'In Salah', region: 'Sud' },
  { code: '58', name: 'In Guezzam', region: 'Sud' }
];

export const INITIAL_DONORS: Donor[] = [
  {
    id: 'd1',
    name: 'Amine Belkacem',
    bloodType: 'O-',
    wilayaCode: '16',
    daira: 'Hussein Dey',
    commune: 'Kouba',
    phone: '0551 23 45 67',
    lastDonationDate: '2026-02-15',
    isAvailable: true,
    notes: 'Donneur universel régulier. Disponible l\'après-midi.'
  },
  {
    id: 'd2',
    name: 'Karima Mansouri',
    bloodType: 'A+',
    wilayaCode: '31',
    daira: 'Oran',
    commune: 'Oran',
    phone: '0662 89 74 12',
    lastDonationDate: '2025-11-10',
    isAvailable: true,
    notes: 'Disponible sur Oran-centre.'
  },
  {
    id: 'd3',
    name: 'Redouane Chaoui',
    bloodType: 'B+',
    wilayaCode: '25',
    daira: 'Constantine',
    commune: 'Constantine',
    phone: '0770 14 52 36',
    lastDonationDate: '2026-04-01',
    isAvailable: true,
    notes: 'Prêt à se déplacer aux CHU de Constantine.'
  },
  {
    id: 'd4',
    name: 'Yasmina Khelifi',
    bloodType: 'AB-',
    wilayaCode: '09',
    daira: 'Blida',
    commune: 'Blida',
    phone: '0555 36 98 74',
    lastDonationDate: '',
    isAvailable: true,
    notes: 'Groupe sanguin rare, contactez-moi si besoin réel urgent.'
  },
  {
    id: 'd5',
    name: 'Sofiane Hamidi',
    bloodType: 'O+',
    wilayaCode: '16',
    daira: 'Dar El Beida',
    commune: 'Bab Ezzouar',
    phone: '0658 41 23 78',
    lastDonationDate: '2026-03-30',
    isAvailable: false,
    notes: 'Indisponible temporairement (don récent).'
  },
  {
    id: 'd6',
    name: 'Mustapha Merah',
    bloodType: 'O-',
    wilayaCode: '15',
    daira: 'Tizi Ouzou',
    commune: 'Tizi-Ouzou',
    phone: '0791 44 88 22',
    lastDonationDate: '2025-10-05',
    isAvailable: true,
    notes: 'Disponible à Tizi Ouzou ville.'
  }
];

export const INITIAL_EMERGENCY_CALLS: EmergencyCall[] = [
  {
    id: 'e1',
    hospital: 'CHU Mustapha Bacha (Alger)',
    location: 'Surgical Unit - Bloc opératoire',
    wilayaCode: '16',
    bloodType: 'O-',
    contactPhone: '0550 11 22 33',
    patientName: 'Enfant en chirurgie cardiaque',
    description: 'Besoin de 3 poches de sang O- de façon extrêmement urgente. Merci de nous contacter directement.',
    createdAt: '2026-05-28T10:00:00Z',
    unitsNeeded: 3,
    unitsGathered: 1
  },
  {
    id: 'e2',
    hospital: 'CHU de Constantine (Hôpital Benbadis)',
    location: 'Maternity Ward - Service Maternité',
    wilayaCode: '25',
    bloodType: 'AB-',
    contactPhone: '0663 45 61 72',
    patientName: 'Mme Haddad',
    description: 'Complications post-accouchement. Groupe AB négatif très recherché d\'ici ce soir.',
    createdAt: '2026-05-28T14:30:00Z',
    unitsNeeded: 2,
    unitsGathered: 0
  },
  {
    id: 'e3',
    hospital: 'CHU d\'Oran (Hôpital Plateau)',
    location: 'Hematology Room 4B',
    wilayaCode: '31',
    bloodType: 'B-',
    contactPhone: '0772 99 88 77',
    patientName: 'Khenchela Mohamed',
    description: 'Patient atteint de leucémie en thérapie active. Cherche donneurs B- compatibles.',
    createdAt: '2026-05-27T09:15:00Z',
    unitsNeeded: 4,
    unitsGathered: 2
  }
];

// Reference Table: [Donor Type] -> Can Donate To
export const BLOOD_COMPATIBILITY: Record<BloodType, { giveTo: BloodType[]; receiveFrom: BloodType[] }> = {
  'O-': {
    giveTo: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'], // Universal Donor
    receiveFrom: ['O-']
  },
  'O+': {
    giveTo: ['O+', 'A+', 'B+', 'AB+'],
    receiveFrom: ['O+', 'O-']
  },
  'A-': {
    giveTo: ['A+', 'A-', 'AB+', 'AB-'],
    receiveFrom: ['A-', 'O-']
  },
  'A+': {
    giveTo: ['A+', 'AB+'],
    receiveFrom: ['A+', 'A-', 'O+', 'O-']
  },
  'B-': {
    giveTo: ['B+', 'B-', 'AB+', 'AB-'],
    receiveFrom: ['B-', 'O-']
  },
  'B+': {
    giveTo: ['B+', 'AB+'],
    receiveFrom: ['B+', 'B-', 'O+', 'O-']
  },
  'AB-': {
    giveTo: ['AB+', 'AB-'],
    receiveFrom: ['AB-', 'A-', 'B-', 'O-']
  },
  'AB+': {
    giveTo: ['AB+'], // Universal Receiver
    receiveFrom: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']
  }
};
