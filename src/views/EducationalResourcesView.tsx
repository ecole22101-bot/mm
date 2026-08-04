import React, { useState } from 'react';
import { BookOpen, Phone, Download, ExternalLink, ShieldAlert, HeartHandshake, Leaf, FileText, HeartPulse, Globe } from 'lucide-react';

export const EducationalResourcesView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'sr' | 'vbg' | 'odd'>('sr');

  const srGuides = [
    { title: 'Guide Complet de la Santé Reproductive des Jeunes', type: 'Fiche Pratique', size: '1.2 MB', desc: 'Prévention, hygiène, éducation complète à la sexualité et accès aux services de santé au Sénégal.' },
    { title: 'Droits en Santé Sexuelle et Reproductive (DSSR)', type: 'Infographie UNFPA', size: '850 KB', desc: 'Comprendre ses droits, l\'autonomie corporelle et les services de conseil gratuits.' }
  ];

  const vbgGuides = [
    { title: 'Lutte contre les Violences Basées sur le Genre (VBG)', type: 'Guide Officiel', size: '2.0 MB', desc: 'Identifier les formes de violence, connaître les recours juridiques et les centres d\'écoute.' },
    { title: 'Numéro Vert National d\'Urgence : 116', type: 'Assistance Directe', size: 'Gratuit', desc: 'Ligne téléphonique gratuite d\'écoute, de signalement et d\'assistance psychologique 24h/24.' }
  ];

  const oddGuides = [
    { title: 'Les 17 Objectifs de Développement Durable (ODD) au Sénégal', type: 'Brochure ONU', size: '3.4 MB', desc: 'Présentation de l\'Agenda 2030 et des actions citoyennes menées par la jeunesse sénégalaise.' },
    { title: 'Guide d\'Action Éco-Citoyenne & Recyclage', type: 'Manuel Pratique', size: '1.5 MB', desc: 'Comment contribuer quotidiennement aux ODD 12, 13, 14 et 15 dans sa commune.' }
  ];

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Title Header Banner */}
      <div className="bg-gradient-to-r from-[#006097] to-[#007abd] text-white p-5 rounded-3xl shadow-md space-y-1">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-white" />
          <h1 className="text-xl font-black">Ressources Éducatives UNFPA</h1>
        </div>
        <p className="text-xs text-white/90">
          Consultez et téléchargez les guides d'information sur la Santé Reproductive, les VBG et les ODD.
        </p>
      </div>

      {/* Emergency Hotline Banner for VBG */}
      <div className="bg-[#ba0030] text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <ShieldAlert className="w-7 h-7 text-[#ffba4b] animate-pulse" />
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider">Urgence VBG - Ligne Gratuite</h3>
            <p className="text-sm font-black">Composez le 116 (Numéro Vert)</p>
          </div>
        </div>
        <a
          href="tel:116"
          className="bg-white text-[#ba0030] font-black px-3.5 py-1.5 rounded-xl text-xs shadow-xs hover:bg-slate-100 transition-all"
        >
          Appeler 116
        </a>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-1.5 border-b border-[#e2e2e2] pb-1">
        <button
          onClick={() => setActiveCategory('sr')}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeCategory === 'sr' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2]'
          }`}
        >
          <HeartPulse className="w-4 h-4 shrink-0" />
          <span>Santé Reproductive (SR)</span>
        </button>
        <button
          onClick={() => setActiveCategory('vbg')}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeCategory === 'vbg' ? 'bg-[#ba0030] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2]'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Violences (VBG)</span>
        </button>
        <button
          onClick={() => setActiveCategory('odd')}
          className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeCategory === 'odd' ? 'bg-[#00875a] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2]'
          }`}
        >
          <Leaf className="w-4 h-4 shrink-0" />
          <span>17 ODD ONU</span>
        </button>
      </div>

      {/* Resource Cards */}
      <div className="space-y-3">
        {(activeCategory === 'sr' ? srGuides : activeCategory === 'vbg' ? vbgGuides : oddGuides).map((g, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl border border-[#e2e2e2] shadow-xs space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-extrabold bg-[#e6f3fa] text-[#006097] px-2.5 py-0.5 rounded-md uppercase">
                  {g.type}
                </span>
                <h3 className="text-sm font-black text-[#1b1b1b] mt-1">{g.title}</h3>
              </div>
              <span className="text-[10px] text-[#707882] font-bold">{g.size}</span>
            </div>
            <p className="text-xs text-[#404851] leading-relaxed">{g.desc}</p>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => alert(`Téléchargement de: ${g.title}`)}
                className="bg-[#006097] hover:bg-[#007abd] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
