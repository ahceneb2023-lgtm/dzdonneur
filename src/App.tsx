/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Search, 
  AlertCircle, 
  UserPlus, 
  HeartHandshake, 
  Share2,
  CheckCircle
} from 'lucide-react';
import { Donor, EmergencyCall } from './types';
import { WILAYAS, INITIAL_DONORS, INITIAL_EMERGENCY_CALLS } from './data';
import { api } from './api';
import DonorSearch from './components/DonorSearch';
import EmergencyFeed from './components/EmergencyFeed';
import DonorRegistration from './components/DonorRegistration';

export default function App() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [emergencyCalls, setEmergencyCalls] = useState<EmergencyCall[]>([]);
  const [currentTab, setCurrentTab] = useState<'search' | 'emergencies' | 'register'>('search');
  const [appUrl, setAppUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [donorsData, emergenciesData] = await Promise.all([
          api.getDonors(),
          api.getEmergencies(),
        ]);
        setDonors(donorsData);
        setEmergencyCalls(emergenciesData);
        if (donorsData.length) localStorage.setItem('dz_donors', JSON.stringify(donorsData));
        if (emergenciesData.length) localStorage.setItem('dz_emergencies', JSON.stringify(emergenciesData));
      } catch (err) {
        console.warn('API indisponible, utilisation du cache local', err);
        const savedDonors = localStorage.getItem('dz_donors');
        const savedCalls = localStorage.getItem('dz_emergencies');
        const parsedDonors = savedDonors ? JSON.parse(savedDonors) : null;
        const parsedCalls = savedCalls ? JSON.parse(savedCalls) : null;
        // localStorage donors first (user's real data), then append INITIAL_DONORS
        const mergedDonors = parsedDonors?.length ? [...parsedDonors] : [];
        for (const d of INITIAL_DONORS) {
          if (!mergedDonors.some(m => m.phone === d.phone)) {
            mergedDonors.push(d);
          }
        }
        setDonors(mergedDonors);
        setEmergencyCalls(parsedCalls?.length ? parsedCalls : INITIAL_EMERGENCY_CALLS);
      } finally {
        setLoading(false);
      }
    }
    loadData();
    setAppUrl(window.location.href);
  }, []);

  const handleRegisterDonor = async (newDonorData: Omit<Donor, 'id'>) => {
    const addLocally = (donor: Donor) => {
      setDonors(prev => {
        const updated = [donor, ...prev];
        localStorage.setItem('dz_donors', JSON.stringify(updated));
        return updated;
      });
    };
    try {
      const created = await api.createDonor(newDonorData);
      addLocally(created);
    } catch (err) {
      console.warn('API indisponible, sauvegarde locale', err);
      const localDonor = { ...newDonorData, id: `d_local_${Date.now()}` } as Donor;
      addLocally(localDonor);
    }
    setTimeout(() => setCurrentTab('search'), 1500);
  };

  const handleAddEmergencyCall = async (newCallData: Omit<EmergencyCall, 'id' | 'createdAt' | 'unitsGathered'>) => {
    const addLocally = (call: EmergencyCall) => {
      setEmergencyCalls(prev => {
        const updated = [call, ...prev];
        localStorage.setItem('dz_emergencies', JSON.stringify(updated));
        return updated;
      });
    };
    try {
      const created = await api.createEmergency(newCallData);
      addLocally(created);
    } catch (err) {
      console.warn('API indisponible, sauvegarde locale', err);
      const localCall = {
        ...newCallData,
        id: `e_local_${Date.now()}`,
        createdAt: new Date().toISOString(),
        unitsGathered: 0,
      } as EmergencyCall;
      addLocally(localCall);
    }
  };

  const handleIncrementGathered = async (callId: string) => {
    try {
      const updated = await api.incrementEmergency(callId);
      setEmergencyCalls(prev => prev.map(c => c.id === callId ? updated : c));
    } catch (err) {
      console.warn('API indisponible, mise à jour locale', err);
      setEmergencyCalls(prev => {
        const updated = prev.map(c => {
          if (c.id === callId) return { ...c, unitsGathered: Math.min(c.unitsNeeded, c.unitsGathered + 1) };
          return c;
        });
        localStorage.setItem('dz_emergencies', JSON.stringify(updated));
        return updated;
      });
    }
  };

  // Quick statistics calculation
  const totalDonors = donors.length;
  const activeEmergencies = emergencyCalls.filter(c => c.unitsGathered < c.unitsNeeded).length;
  const oNegativeDonors = donors.filter(d => d.bloodType === 'O-').length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-red-200">
      {/* Top Notification Bar / Algeria Theme Graphic Accent */}
      <div className="bg-red-700 text-white py-2 px-4 shadow-sm text-center text-xs font-semibold tracking-wide flex justify-center items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        <span>الجزائر تتضامن — Plateforme Algérienne de Solidarité et Dons de Sang</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-8">
        
        {/* Header Hero Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
          {/* Subtle background red circle glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-650/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/80 text-red-400 border border-red-900/60 rounded-full text-xs font-semibold">
              <Heart className="w-4 h-4 fill-red-400" id="hero-heart-badge" />
              <span>Chaque don sauve des vies en Algérie</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              DzDonneur <span className="text-red-500">•</span> بنك الدم
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Une plateforme solidaire et bénévole conçue pour mettre en relation immédiate les citoyens volontaires et les familles ayant un besoin de sang urgent dans les 58 Wilayas algériennes.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto flex flex-row md:flex-col gap-3 justify-start md:items-end relative z-10 pt-2 md:pt-0">
            <button
              onClick={() => {
                const shareText = `Rejoignez DzDonneur, la banque de sang solidaire en Algérie pour trouver des donneurs par Wilaya ! \nLien de l'application: ${appUrl}`;
                if (navigator.share) {
                  navigator.share({
                    title: 'Algérie Don de Sang - DzDonneur',
                    text: shareText,
                    url: appUrl
                  });
                } else {
                  navigator.clipboard.writeText(shareText);
                  alert('Lien de partage copié dans le presse-papiers ! Partagez-le avec vos proches sur Viber, Messenger ou Facebook.');
                }
              }}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-750 text-slate-100 border border-slate-750 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer flex-1 md:flex-initial"
            >
              <Share2 className="w-4 h-4" />
              Partager l'App
            </button>
          </div>
        </div>

        {/* Dynamic Key metrics ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="stats-ribbon">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Donneurs Volontaires</span>
              <strong className="text-xl font-bold text-slate-800">{totalDonors} inscrits</strong>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium">Urgences Signalées</span>
              <strong className="text-xl font-bold text-slate-800">{activeEmergencies} en cours</strong>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium font-sans">Groupe O- (Universel)</span>
              <strong className="text-xl font-bold text-slate-800">{oNegativeDonors} disponibles</strong>
            </div>
          </div>
        </div>

        {/* Tab Switcher Actions */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none pb-0.5 gap-2">
          <button
            onClick={() => setCurrentTab('search')}
            className={`px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              currentTab === 'search'
                ? 'border-red-650 text-red-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Chercher un Donneur</span>
          </button>

          <button
            onClick={() => setCurrentTab('emergencies')}
            className={`px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              currentTab === 'emergencies'
                ? 'border-red-650 text-red-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>Appels Urgents ({emergencyCalls.length})</span>
          </button>

          <button
            onClick={() => setCurrentTab('register')}
            className={`px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              currentTab === 'register'
                ? 'border-red-650 text-red-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Devenir Donneur</span>
          </button>


        </div>

        {/* Tab Contents */}
        <div className="transition-all duration-300">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3 text-slate-400">
                <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm font-medium">Chargement des données...</span>
              </div>
            </div>
          ) : (
            <>
              {currentTab === 'search' && (
                <DonorSearch donors={donors} />
              )}

              {currentTab === 'emergencies' && (
                <EmergencyFeed 
                  calls={emergencyCalls} 
                  onAddCall={handleAddEmergencyCall} 
                  onIncrementGathered={handleIncrementGathered} 
                />
              )}

              {currentTab === 'register' && (
                <DonorRegistration onRegister={handleRegisterDonor} />
              )}
            </>
          )}
        </div>

        {/* Community & FAQ guide card */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-slate-800 text-sm">Foire Aux Questions (Algérie)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-500 leading-relaxed">
            <div className="space-y-1.5 p-3 rounded-lg bg-slate-50/50">
              <strong className="text-slate-800 block">Puis-je donner mon sang ?</strong>
              <span>
                Tout citoyen algérien en bonne santé, âgé de 18 à 65 ans et pesant au moins 50 kg peut généralement donner. Veuillez boire suffisamment d'eau avant et après l'opération de don.
              </span>
            </div>
            <div className="space-y-1.5 p-3 rounded-lg bg-slate-50/50">
              <strong className="text-slate-800 block">Où effectuer le don physique ?</strong>
              <span>
                Aux centres de transfusion sanguine (CTS), CHU locaux, banques de sang d'hôpitaux ou lors des campagnes mobiles organisées régulièrement par l'Agence Nationale du Sang (ANS) et le Croissant-Rouge Algérien.
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 text-xs py-10 mt-auto border-t border-slate-800">
        <div className="max-w-5xl w-full mx-auto px-4 text-center space-y-4">
          <p className="font-semibold text-slate-400">DzDonneur — Algérie Don de Sang solidaire</p>
          <p className="max-w-md mx-auto text-slate-500 tracking-wide text-[11px] leading-relaxed">
            Cette application est open-source et gratuite. Elle ne remplace pas les conseils médicaux officiels mais sert d'intermédiaire bénévole de solidarité citoyenne de secours.
          </p>
          <div className="pt-2 flex justify-center gap-1.5 text-slate-600 font-mono text-[10px]">
            <span>Version locale 2.0</span>
            <span>•</span>
            <span>Hébergé via Google AI Studio</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
