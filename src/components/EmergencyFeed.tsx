/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlertCircle, Plus, MapPin, Phone, Clock, FileText, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { EmergencyCall, BloodType, Wilaya } from '../types';
import { WILAYAS } from '../data';

interface EmergencyFeedProps {
  calls: EmergencyCall[];
  onAddCall: (newCall: Omit<EmergencyCall, 'id' | 'createdAt' | 'unitsGathered'>) => void;
  onIncrementGathered: (callId: string) => void;
}

export default function EmergencyFeed({ calls, onAddCall, onIncrementGathered }: EmergencyFeedProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [hospital, setHospital] = useState('');
  const [location, setLocation] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16'); // default Alger
  const [bloodType, setBloodType] = useState<BloodType>('O-');
  const [contactPhone, setContactPhone] = useState('');
  const [patientName, setPatientName] = useState('');
  const [description, setDescription] = useState('');
  const [unitsNeeded, setUnitsNeeded] = useState(3);
  const [submitted, setSubmitted] = useState(false);

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const getWilayaName = (code: string) => {
    return WILAYAS.find(w => w.code === code)?.name || `Wilaya ${code}`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospital || !contactPhone || !description) {
      alert('Veuillez remplir les champs obligatoires (Hôpital, Téléphone, Description).');
      return;
    }

    onAddCall({
      hospital,
      location,
      wilayaCode,
      bloodType,
      contactPhone,
      patientName,
      description,
      unitsNeeded: Number(unitsNeeded)
    });

    // Reset Form
    setHospital('');
    setLocation('');
    setContactPhone('');
    setPatientName('');
    setDescription('');
    setUnitsNeeded(3);
    setShowAddForm(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const formatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return `Publié le ${d.toLocaleDateString('fr-FR')} à ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
  };

  return (
    <div className="space-y-6" id="emergency-feed-component">
      {/* Feed Header */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-red-600 font-bold text-sm uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            <span>Urgences Vitales</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            Recherches de sang d'urgence
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Soutenez les familles algériennes en donnant directement dans nos hôpitaux partenaires.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Fermer le formulaire' : 'Publier un appel d\'urgence'}
        </button>
      </div>

      {submitted && (
        <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl p-4 flex items-center gap-2.5 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span>Votre appel d'urgence pour le don de sang a bien été enregistré avec succès et affiché ci-dessous.</span>
        </div>
      )}

      {/* Add New Emergency Call Card form */}
      {showAddForm && (
        <form onSubmit={handleFormSubmit} className="bg-white rounded-2xl border-2 border-red-100 shadow-sm p-6 space-y-4">
          <h3 className="text-md font-bold text-slate-800">Ajouter un Appel au Don Urgent</h3>
          <p className="text-xs text-slate-500">
            Renseignez précisément les informations hospitalières pour faciliter la tâche des donneurs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Établissement Hospitalier / CHU *
              </label>
              <input
                type="text"
                required
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                placeholder="Ex: CHU Mustapha Bacha"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Wilaya de l'hôpital *
              </label>
              <select
                value={wilayaCode}
                onChange={(e) => setWilayaCode(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-red-500/20 text-slate-500 cursor-pointer"
              >
                {WILAYAS.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Service hospitalier ou lit
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Service Hématologie - Chambre 3"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none-2 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Groupe Sanguin *
                </label>
                <select
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value as BloodType)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs font-bold focus:outline-none cursor-pointer"
                >
                  {bloodTypes.map((bt) => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Poches Requises *
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  required
                  value={unitsNeeded}
                  onChange={(e) => setUnitsNeeded(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Téléphone de contact direct *
              </label>
              <input
                type="tel"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Ex: 0550 11 22 33"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Nom du Patient (Facultatif)
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Initiales ou Nom"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Description de l'urgence ou motivation *
            </label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez précisément l'état d'urgence..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-red-500/20"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold"
            >
              Publier l'urgence
            </button>
          </div>
        </form>
      )}

      {/* Emergency Calls Feed */}
      <div className="space-y-4">
        {calls.length > 0 ? (
          calls.map((call) => {
            const progressPercent = Math.min(100, Math.round((call.unitsGathered / call.unitsNeeded) * 100));
            const isCompleted = call.unitsGathered >= call.unitsNeeded;

            return (
              <div
                key={call.id}
                className={`bg-white rounded-xl border p-5 sm:p-6 transition-all shadow-sm ${
                  isCompleted 
                    ? 'border-emerald-100 bg-emerald-50/10' 
                    : 'border-red-100 hover:border-red-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-3">
                    {/* Urgency Badge */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        isCompleted 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                          : 'bg-red-150 text-red-700 border border-red-200 animate-pulse'
                      }`}>
                        {isCompleted ? 'Besoin Comblé ✅' : 'Recherche Active ⚠️'}
                      </span>

                      <span className="text-xs text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDate(call.createdAt)}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800 text-base flex flex-wrap items-center gap-1.5">
                        {call.hospital}
                        <span className="text-xs text-slate-400 font-normal">
                          ({call.location})
                        </span>
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>Wilaya {call.wilayaCode} - {getWilayaName(call.wilayaCode)}</span>
                        {call.patientName && (
                          <span className="text-slate-400 font-normal">• Patient: {call.patientName}</span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed max-w-2xl bg-slate-50 p-3 rounded-xl border border-slate-100 font-sans">
                      {call.description}
                    </p>
                  </div>

                  {/* Blood Target Badge & Action */}
                  <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-4 shrink-0">
                    <div className="text-center">
                      <span className="w-16 h-16 rounded-2xl bg-red-600 text-white flex flex-col items-center justify-center font-black text-xl shadow-lg shadow-red-600/10 border-2 border-white">
                        {call.bloodType}
                        <span className="text-[9px] font-medium tracking-wide">Sang</span>
                      </span>
                    </div>

                    <div className="flex items-center md:flex-col gap-2">
                      <a
                        href={`tel:${call.contactPhone.replace(/\s+/g, '')}`}
                        className="px-4 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-150 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Contacter: {call.contactPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Progress Tracking Bar */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center text-xs text-slate-500 mb-1.5">
                    <span className="font-medium">
                      Poches de sang mobilisées : <strong className="text-slate-800">{call.unitsGathered}</strong> / <strong className="text-slate-800">{call.unitsNeeded}</strong>
                    </span>
                    <span className="font-bold text-red-600">{progressPercent}%</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isCompleted ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>

                    {!isCompleted && (
                      <button
                        onClick={() => onIncrementGathered(call.id)}
                        className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 rounded-lg whitespace-nowrap cursor-pointer transition-all shrink-0"
                        title="Simuler un don effectué"
                      >
                        <HeartPulse className="w-3.5 h-3.5 text-red-500 leading-none inline" /> +1 Poche
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center max-w-md mx-auto shadow-sm">
            <AlertCircle className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h4 className="font-semibold text-slate-800 text-sm">Aucun appel urgent à ce jour</h4>
            <p className="text-xs text-slate-500 mt-2">
              Dieu soit loué ! Aucun cas de recherche d'urgence n'a été publié récemment pour le moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Icon wrapper to avoid missing reference
function HeartPulse(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l1.5-4.5 2 9 1.5-4.5h3.28" />
    </svg>
  );
}
