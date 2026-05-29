/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Sparkles, Share2, Smartphone, Code, HeartHandshake } from 'lucide-react';

interface InstallGuideProps {
  appName: string;
}

export default function InstallGuide({ appName }: InstallGuideProps) {
  return (
    <div id="install-guide" className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-red-50 text-red-600 rounded-xl">
          <Download className="w-6 h-6" id="idx-download-icon" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Comment télécharger et installer votre application ?
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Cette application web est entièrement responsive et prête à être utilisée ou partagée.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {/* Step 1 */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100/80 hover:border-red-100 transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono font-medium text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full">
                Option 1
              </span>
              <Smartphone className="w-5 h-5 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 text-sm">Installer sur Mobile (PWA)</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Ouvrez le lien de l'application sur votre téléphone (Safari sur iOS ou Chrome sur Android).
              Appuyez sur <span className="font-semibold text-slate-700">"Ajouter à l'écran d'accueil"</span> depuis le menu de partage pour l'utiliser comme une application native.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/50">
            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 inline" /> Aucun Store requis
            </span>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100/80 hover:border-red-100 transition-all flex flex-col justify-between" id="step-export">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono font-medium text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full">
                Option 2
              </span>
              <Code className="w-5 h-5 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 text-sm">Télécharger le code source (ZIP)</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Pour modifier le code ou l'héberger de façon indépendante, vous pouvez l'exporter. Cliquez sur l'icône <span className="font-semibold text-slate-700">Paramètres</span> en haut à droite d'AI Studio, puis choisissez <span className="font-semibold text-slate-700">"Export to ZIP"</span> ou connectez-la à votre compte GitHub.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/50">
            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 inline" /> Code complet inclus (React + TS)
            </span>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100/80 hover:border-red-100 transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono font-medium text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full">
                Option 3
              </span>
              <Share2 className="w-5 h-5 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-800 text-sm">Partager l'application active</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Utilisez le bouton <span className="font-semibold text-slate-700">"Share"</span> en haut de l'interface Google AI Studio pour obtenir un lien web public et partageable. Vos proches et les donneurs en Algérie pourront s'y connecter instantanément.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/50">
            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 inline" /> Lien hébergé gratuitement
            </span>
          </div>
        </div>
      </div>

      <div className="bg-red-50/50 rounded-xl p-4 border border-red-50 flex items-center gap-3.5 text-slate-700">
        <HeartHandshake className="w-5 h-5 text-red-500 shrink-0" id="heart-handshake-accent" />
        <p className="text-xs leading-relaxed">
          <strong>Note de solidarité :</strong> Cette application contribue à sauver des vies en facilitant la mise en relation entre donneurs volontaires et les hôpitaux en Algérie. Les données enregistrées ici restent stockées de manière sécurisée et confidentielle sur votre appareil (Stockage Local).
        </p>
      </div>
    </div>
  );
}
