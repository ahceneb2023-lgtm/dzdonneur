/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Heart, User, Phone, MapPin, Sparkles, Shield, AlertTriangle, Clock, MessageCircle } from 'lucide-react';
import { Donor, BloodType, ContactHours, ContactMethod } from '../types';
import { WILAYAS } from '../data';
import { api } from '../api';

interface DonorRegistrationProps {
  onRegister: (newDonor: Omit<Donor, 'id'>) => void;
}

const CONTACT_HOURS: { value: ContactHours; label: string }[] = [
  { value: '8h-17h', label: '8h à 17h' },
  { value: '7h-22h', label: '7h à 22h' },
  { value: '24h/24', label: '24h/24' },
];

const CONTACT_METHODS: { value: ContactMethod; label: string }[] = [
  { value: 'appel', label: 'Appel' },
  { value: 'sms', label: 'SMS' },
  { value: 'les deux', label: 'Les deux' },
];

export default function DonorRegistration({ onRegister }: DonorRegistrationProps) {
  const [name, setName] = useState('');
  const [bloodType, setBloodType] = useState<BloodType>('O+');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [daira, setDaira] = useState('');
  const [commune, setCommune] = useState('');
  const [phone, setPhone] = useState('');
  const [contactHours, setContactHours] = useState<ContactHours>('8h-17h');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('appel');
  const [notes, setNotes] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [success, setSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [subdivisions, setSubdivisions] = useState<Record<string, { name: string; dairas: Record<string, string[]> }> | null>(null);

  useEffect(() => {
    api.getSubdivisions().then(setSubdivisions).catch(() => setSubdivisions(null));
  }, []);

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const wilayaData = subdivisions?.[wilayaCode];
  const hasSubdivisions = !!wilayaData;
  const dairas = hasSubdivisions ? Object.keys(wilayaData.dairas) : [];
  const communes = hasSubdivisions && daira ? wilayaData.dairas[daira] || [] : [];

  const validatePhone = (phoneNumber: string) => {
    // Basic Algerian phone regex (Mobilis: 06, Djezzy: 07, Ooredoo: 05) followed by 8 figures
    const cleanNum = phoneNumber.replace(/\s+/g, '');
    const regex = /^(05|06|07)[0-9]{8}$/;
    return regex.test(cleanNum);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');

    if (!name.trim()) return;

    if (!validatePhone(phone)) {
      setPhoneError('Veuillez entrer un numéro de téléphone algérien valide (ex: 0551234567, 0662345678, 0770123456).');
      return;
    }

    if (!acceptedTerms) {
      alert('Veuillez accepter d\'être contacté par des personnes recherchant du sang en Algérie.');
      return;
    }

    onRegister({
      name: name.trim(),
      bloodType,
      wilayaCode,
      daira: daira || undefined,
      commune: commune || undefined,
      phone,
      contactHours,
      contactMethod,
      isAvailable: true,
      notes: notes.trim() || undefined
    });

    setName('');
    setDaira('');
    setCommune('');
    setPhone('');
    setNotes('');
    setAcceptedTerms(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-6" id="donor-registration-component">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-red-50 text-red-600 rounded-xl">
          <Heart className="w-6 h-6 fill-red-600 animate-pulse" id="heart-register-icon" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Devenir donneur bénévole
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Rejoignez la banque de solidarité nationale. Votre geste désintéressé peut sauver une vie précieuse en Algérie.
          </p>
        </div>
      </div>

      {success && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 text-emerald-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wide">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>Formulaire Enregistré !</span>
          </div>
          <p className="text-xs">
            Merci infiniment ! Vous êtes officiellement inscrit(e) sur la liste publique des donneurs de sang d'Algérie. Votre contact est désormais visible par les personnes ou établissements hospitaliers dans le besoin.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Nom complet (ou Pseudonyme) *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Mohamed Amine"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Numéro de téléphone algérien *
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError('');
                }}
                placeholder="Ex: 0551 23 45 67"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all font-sans ${
                  phoneError 
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' 
                    : 'border-slate-200 focus:ring-red-500/20 focus:border-red-500'
                }`}
              />
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
            {phoneError && (
              <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1 font-medium font-sans">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {phoneError}
              </p>
            )}
          </div>

          {/* Contact Hours */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              <Clock className="w-3.5 h-3.5 inline mr-1" />Disponibilité (Créneaux)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CONTACT_HOURS.map((ch) => (
                <button
                  key={ch.value}
                  type="button"
                  onClick={() => setContactHours(ch.value)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    contactHours === ch.value
                      ? 'bg-red-600 border-red-600 text-white shadow-sm shadow-red-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Method */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              <MessageCircle className="w-3.5 h-3.5 inline mr-1" />Moyen de contact
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CONTACT_METHODS.map((cm) => (
                <button
                  key={cm.value}
                  type="button"
                  onClick={() => setContactMethod(cm.value)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    contactMethod === cm.value
                      ? 'bg-red-600 border-red-600 text-white shadow-sm shadow-red-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cm.label}
                </button>
              ))}
            </div>
          </div>

          {/* Blood Type Group */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Groupe Sanguin *
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {bloodTypes.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => setBloodType(bt)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                    bloodType === bt
                      ? 'bg-red-600 border-red-600 text-white shadow-sm shadow-red-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>

          {/* Wilaya Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Votre Wilaya de Résidence *
            </label>
            <div className="relative">
              <select
                value={wilayaCode}
                onChange={(e) => { setWilayaCode(e.target.value); setDaira(''); setCommune(''); }}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
              >
                {WILAYAS.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Daïra *
            </label>
            {hasSubdivisions ? (
              <select
                value={daira}
                onChange={(e) => { setDaira(e.target.value); setCommune(''); }}
                required
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
              >
                <option value="">Sélectionnez une daïra</option>
                {dairas.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={daira}
                onChange={(e) => setDaira(e.target.value)}
                placeholder="Ex: Azazga, Draâ Ben Khedda..."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Commune *
            </label>
            {hasSubdivisions && daira ? (
              <select
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
              >
                <option value="">Sélectionnez une commune</option>
                {communes.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                placeholder="Ex: Freha, Tadmaït..."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
            )}
          </div>
        </div>

        {/* Custom Notes / Free text */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Disponibilité et Commentaires additionnels (Optionnel)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex: Disponible les weekends, véhiculé, prêt à me déplacer à Alger-centre..."
            rows={3}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
          />
        </div>

        {/* Dynamic Warning Safeguard */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 flex items-start gap-3">
          <Shield className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-800">Assurance Protection de la Vie Privée</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Vos coordonnées ne seront utilisées que de manière stricte par des personnes cherchant des donneurs de sang compatibles pour des raisons de santé urgentes.
            </p>
          </div>
        </div>

        {/* Action checklist box */}
        <label className="flex items-start gap-2.5 select-none cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="w-4 h-4 rounded text-red-650 accent-red-600 border-slate-300 mt-0.5 cursor-pointer"
          />
          <span className="text-xs text-slate-600 leading-relaxed font-medium">
            J'accepte d'apparaître publiquement sur la liste des donneurs algériens et certifie que les informations fournies sont sincères et exactes.
          </span>
        </label>

        {/* Submit action */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-3 rounded-xl shadow-lg shadow-red-600/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-white" />
          S'enregistrer comme Donneur Volontaire
        </button>
      </form>
    </div>
  );
}
