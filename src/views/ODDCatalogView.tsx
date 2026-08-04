import React, { useState } from 'react';
import { Search, Shield, CheckCircle2, ArrowRight, Filter } from 'lucide-react';
import { CheckpointRecord } from '../offline/database';

interface ODDCatalogViewProps {
  checkpoints: CheckpointRecord[];
  onSelectCheckpoint: (id: number) => void;
}

export const ODDCatalogView: React.FC<ODDCatalogViewProps> = ({
  checkpoints,
  onSelectCheckpoint,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Tous' | 'Social' | 'Climat' | 'Prospérité'>('Tous');

  const getCategory = (oddNumber: number): 'Social' | 'Climat' | 'Prospérité' => {
    if ([1, 2, 3, 4, 5, 10, 16].includes(oddNumber)) return 'Social';
    if ([6, 12, 13, 14, 15].includes(oddNumber)) return 'Climat';
    return 'Prospérité';
  };

  const filteredCheckpoints = checkpoints.filter((cp) => {
    const matchesSearch = cp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `odd ${cp.oddNumber}`.includes(searchTerm.toLowerCase());

    const category = getCategory(cp.oddNumber);
    const matchesCategory = selectedCategory === 'Tous' || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold text-[#1b1b1b]">Les 17 ODD</h1>
        <p className="text-xs text-[#404851]">
          Explorez les Objectifs de Développement Durable de l'ONU
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#707882] absolute left-3 top-3" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher un ODD (ex: Santé, Climat, 3...)"
          className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#bfc7d2] rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#006097]"
        />
      </div>

      {/* Categories Filter Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {(['Tous', 'Social', 'Climat', 'Prospérité'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 transition-all ${
              selectedCategory === cat
                ? 'bg-[#006097] text-white shadow-xs'
                : 'bg-white text-[#404851] border border-[#e2e2e2]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of 17 ODD Cards */}
      <div className="grid grid-cols-1 gap-3">
        {filteredCheckpoints.map((cp) => (
          <button
            key={cp.id}
            onClick={() => onSelectCheckpoint(cp.id)}
            className={`p-4 rounded-2xl border text-left flex items-start space-x-3 transition-all hover:shadow-md ${
              cp.isCompleted
                ? 'bg-[#e6f7f0] border-[#00875a]'
                : 'bg-white border-[#e2e2e2]'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 shadow-xs ${
              cp.isCompleted ? 'bg-[#00875a] text-white' : 'bg-[#006097] text-white'
            }`}>
              {cp.oddNumber}
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#707882] uppercase">
                  ODD {cp.oddNumber} • {getCategory(cp.oddNumber)}
                </span>
                {cp.isCompleted && (
                  <span className="text-[10px] bg-[#00875a] text-white px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Validé</span>
                  </span>
                )}
              </div>

              <h3 className="font-extrabold text-sm text-[#1b1b1b] leading-tight">
                {cp.title}
              </h3>

              <p className="text-xs text-[#404851] line-clamp-2">
                {cp.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
