import React, { useState, useEffect } from 'react';
import { Search, MapPin, Phone, CheckCircle2, XCircle, Info, Clock, MessageCircle, CheckSquare, Square, Send, Copy } from 'lucide-react';
import { Donor, BloodType } from '../types';
import { WILAYAS, BLOOD_COMPATIBILITY } from '../data';
import { api } from '../api';

interface DonorSearchProps {
  donors: Donor[];
}

export default function DonorSearch({ donors }: DonorSearchProps) {
  const [selectedWilaya, setSelectedWilaya] = useState<string>('');
  const [selectedBloodType, setSelectedBloodType] = useState<BloodType | ''>('');
  const [selectedDaira, setSelectedDaira] = useState<string>('');
  const [selectedCommune, setSelectedCommune] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [revealedContacts, setRevealedContacts] = useState<Set<string>>(new Set());
  const [subdivisions, setSubdivisions] = useState<Record<string, { name: string; dairas: Record<string, string[]> }> | null>(null);

  useEffect(() => {
    api.getSubdivisions().then(setSubdivisions).catch(() => setSubdivisions(null));
  }, []);

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const wilayaData = subdivisions?.[selectedWilaya];
  const hasSubdivisions = !!wilayaData;
  const dairas = hasSubdivisions ? Object.keys(wilayaData.dairas) : [];
  const communes = hasSubdivisions && selectedDaira ? wilayaData.dairas[selectedDaira] || [] : [];

  const eq = (a: string, b: string) => a.localeCompare(b, 'fr', { sensitivity: 'base' }) === 0;

  const filteredDonors = donors.filter((donor) => {
    const matchesWilaya = !selectedWilaya || donor.wilayaCode === selectedWilaya;
    const matchesBlood = !selectedBloodType || donor.bloodType === selectedBloodType;
    const matchesDaira = !selectedDaira || (donor.daira && eq(donor.daira, selectedDaira));
    const matchesCommune = !selectedCommune || (donor.commune && eq(donor.commune, selectedCommune));
    const matchesSearch = !searchQuery || 
      donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.phone.includes(searchQuery);
    return matchesWilaya && matchesBlood && matchesDaira && matchesCommune && matchesSearch;
  });

  const getWilayaName = (code: string) => {
    return WILAYAS.find(w => w.code === code)?.name || `Wilaya ${code}`;
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    setSelectAll(false);
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedIds(new Set());
      setSelectAll(false);
    } else {
      setSelectedIds(new Set(filteredDonors.map(d => d.id)));
      setSelectAll(true);
    }
  };

  const getSelected = () => filteredDonors.filter(d => selectedIds.has(d.id));

  const handleWhatsApp = () => {
    const selected = getSelected();
    if (selected.length === 0) return;
    const num = selected[0].phone.replace(/\s+/g, '');
    const dzaNum = num.startsWith('0') ? '213' + num.slice(1) : num;
    window.open(`https://wa.me/${dzaNum}`, '_blank');
  };

  const handleCopyPhones = () => {
    const selected = getSelected();
    if (selected.length === 0) return;
    const text = selected.map(d => `${d.name}: ${d.phone}`).join('\n');
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6" id="donor-search-component">
      {/* Search Header and Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Search className="w-5 h-5 text-red-600" />
            Trouver un donneur en Algérie
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Recherchez parmi les donneurs volontaires par Wilaya de résidence et par groupe sanguin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Nom ou Téléphone
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex: Amine"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Wilaya (Résidence)
            </label>
            <div className="relative">
              <select
                value={selectedWilaya}
                onChange={(e) => { setSelectedWilaya(e.target.value); setSelectedDaira(''); setSelectedCommune(''); }}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
              >
                <option value="">Toutes les Wilayas (58)</option>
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
              Daïra
            </label>
            {hasSubdivisions ? (
              <select
                value={selectedDaira}
                onChange={(e) => { setSelectedDaira(e.target.value); setSelectedCommune(''); }}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
              >
                <option value="">Toutes les daïras</option>
                {dairas.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={selectedDaira}
                onChange={(e) => { setSelectedDaira(e.target.value); setSelectedCommune(''); }}
                placeholder="Ex: Azazga, Boghni..."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
              />
            )}
          </div>

          {selectedDaira && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Commune
              </label>
              {hasSubdivisions ? (
                <select
                  value={selectedCommune}
                  onChange={(e) => { setSelectedCommune(e.target.value); }}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Toutes les communes</option>
                  {communes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={selectedCommune}
                  onChange={(e) => { setSelectedCommune(e.target.value); }}
                  placeholder="Ex: Freha, Tadmaït..."
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all font-sans"
                />
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Groupe Sanguin
            </label>
            <div className="flex flex-wrap gap-1.5">
              {bloodTypes.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => setSelectedBloodType(selectedBloodType === bt ? '' : bt)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg text-xs font-bold transition-all border ${
                    selectedBloodType === bt
                      ? 'bg-red-600 border-red-600 text-white shadow-sm shadow-red-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {selectedBloodType && (
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                  Compatibilité du groupe {selectedBloodType}
                </h4>
                <div className="text-xs text-slate-500 mt-1 space-y-1">
                  <p><span className="font-semibold text-slate-700">Peut donner à :</span> {BLOOD_COMPATIBILITY[selectedBloodType].giveTo.join(', ')}</p>
                  <p><span className="font-semibold text-slate-700">Peut recevoir de :</span> {BLOOD_COMPATIBILITY[selectedBloodType].receiveFrom.join(', ')}</p>
                </div>
              </div>
            </div>
            {selectedBloodType === 'O-' && <span className="text-[11px] font-bold text-red-700 bg-red-100/70 border border-red-200 px-3 py-1 rounded-full">Donneur Universel ❤️</span>}
            {selectedBloodType === 'AB+' && <span className="text-[11px] font-bold text-teal-700 bg-teal-100/70 border border-teal-200 px-3 py-1 rounded-full">Receveur Universel ✨</span>}
          </div>
        )}
      </div>

      {/* Donors Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {(selectedWilaya || selectedBloodType || searchQuery || selectedDaira) && (
          <div className="flex justify-end px-4 pt-4">
            <button
              onClick={() => { setSelectedWilaya(''); setSelectedBloodType(''); setSelectedDaira(''); setSelectedCommune(''); setSearchQuery(''); }}
              className="text-xs font-medium text-red-600 hover:text-red-700 hover:underline cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {filteredDonors.length > 0 ? (
          <>
            {/* Bulk Actions */}
            {selectedIds.size > 0 && (
              <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border-b border-red-100 flex-wrap">
                <span className="text-xs font-semibold text-red-700">{selectedIds.size} sélectionné(s)</span>
                <button
                  onClick={handleWhatsApp}
                  className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> WhatsApp
                </button>
                <button
                  onClick={handleCopyPhones}
                  className="px-3 py-1.5 border border-red-200 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-100 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" /> Copier les numéros
                </button>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-3 text-left w-10">
                      <button onClick={toggleSelectAll} className="cursor-pointer text-slate-500 hover:text-slate-800">
                        {selectAll ? <CheckSquare className="w-4 h-4 text-red-600" /> : <Square className="w-4 h-4" />}
                      </button>
                    </th>
                    <th className="p-3 text-left font-semibold text-slate-500 uppercase tracking-wider">Nom</th>
                    <th className="p-3 text-left font-semibold text-slate-500 uppercase tracking-wider">Wilaya</th>
                    <th className="p-3 text-left font-semibold text-slate-500 uppercase tracking-wider">Groupe</th>
                    <th className="p-3 text-left font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                    <th className="p-3 text-left font-semibold text-slate-500 uppercase tracking-wider">Dispo.</th>
                    <th className="p-3 text-center font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDonors.map((donor) => (
                    <tr key={donor.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-all">
                      <td className="p-3">
                        <button onClick={() => toggleSelect(donor.id)} className="cursor-pointer text-slate-500 hover:text-slate-800">
                          {selectedIds.has(donor.id) ? <CheckSquare className="w-4 h-4 text-red-600" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-800">{donor.name}</div>
                        {donor.daira && <div className="text-[10px] text-slate-400">{donor.daira}{donor.commune ? ` / ${donor.commune}` : ''}</div>}
                      </td>
                      <td className="p-3 text-slate-600">Wilaya {donor.wilayaCode}<br/>{getWilayaName(donor.wilayaCode)}</td>
                      <td className="p-3">
                        <span className="inline-block px-2 py-1 bg-red-50 text-red-700 font-bold rounded-md border border-red-100 text-xs">
                          {donor.bloodType}
                        </span>
                      </td>
                      <td className="p-3">
                        {revealedContacts.has(donor.id) ? (
                          <>
                            <div className="font-mono text-slate-700">{donor.phone}</div>
                            <button
                              onClick={() => setRevealedContacts(prev => { const n = new Set(prev); n.delete(donor.id); return n; })}
                              className="text-[10px] text-slate-400 hover:text-slate-600 mt-0.5 cursor-pointer"
                            >
                              Masquer
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setRevealedContacts(prev => new Set(prev).add(donor.id))}
                            className="text-xs text-red-600 hover:text-red-700 hover:underline cursor-pointer"
                          >
                            Afficher le contact
                          </button>
                        )}
                        {revealedContacts.has(donor.id) && (donor.contactHours || donor.contactMethod) && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {donor.contactHours && <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-400"><Clock className="w-2.5 h-2.5" />{donor.contactHours}</span>}
                            {donor.contactMethod && <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-400"><MessageCircle className="w-2.5 h-2.5" />{donor.contactMethod}</span>}
                          </div>
                        )}
                      </td>
                      <td className="p-3">
                        {donor.isAvailable ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Disponible
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <XCircle className="w-3.5 h-3.5" /> Indisponible
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {revealedContacts.has(donor.id) && (
                          <a
                            href={`tel:${donor.phone.replace(/\s+/g, '')}`}
                            className="inline-block px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-[11px] font-medium hover:bg-red-700 transition-all"
                          >
                            <Phone className="w-3 h-3 inline" /> Appel
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="p-12 text-center max-w-md mx-auto">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h4 className="font-semibold text-slate-800 text-sm">Aucun donneur trouvé</h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              {donors.length === 0
                ? 'Aucun donneur inscrit pour le moment. Soyez le premier à vous inscrire !'
                : 'Aucun donneur ne correspond aux filtres sélectionnés.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
