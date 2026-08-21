import React from 'react';
import { Cpu, CheckCircle2, Zap, Download, Layers, Sparkles } from 'lucide-react';
import type { CatalogHealthStats } from '../types/product';

interface HeaderProps {
  activeTab: 'ingest' | 'hitl' | 'kg' | 'analytics' | 'rag' | 'unilog';
  setActiveTab: (tab: 'ingest' | 'hitl' | 'kg' | 'analytics' | 'rag' | 'unilog') => void;
  stats: CatalogHealthStats;
  onOpenExport: () => void;
}

const TABS: { id: HeaderProps['activeTab']; label: string; color: string }[] = [
  { id: 'ingest',    label: '1. Ingest & Extract',     color: 'indigo' },
  { id: 'hitl',      label: '2. HITL Provenance',      color: 'violet' },
  { id: 'kg',        label: '3. Knowledge Graph',       color: 'cyan'   },
  { id: 'analytics', label: '4. Quality & Commerce',   color: 'emerald' },
  { id: 'rag',       label: '5. Spec RAG Search',      color: 'amber'  },
  { id: 'unilog',    label: '6. Unilog Benchmark',     color: 'rose'   },
];

const TAB_ACTIVE_STYLES: Record<string, string> = {
  indigo:  'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-200',
  violet:  'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-200',
  cyan:    'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-200',
  emerald: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200',
  amber:   'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-lg shadow-amber-200',
  rose:    'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-200',
};

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, stats, onOpenExport }) => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-6 py-3 flex flex-col gap-3">

        {/* Top row: Logo + Stats + Export */}
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 shadow-md">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold text-gray-900 tracking-tight">IndusIntel AI</h1>
                <span className="badge bg-indigo-100 text-indigo-600 border border-indigo-200">
                  <Sparkles className="w-3 h-3" /> v2.4 Industrial
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden md:block">Autonomous Product Intelligence · ETIM / UNSPSC · Lineage Validation</p>
            </div>
          </div>

          {/* Live Metrics */}
          <div className="hidden lg:flex items-center gap-5 px-5 py-2 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-500" />
              <div>
                <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Catalog</div>
                <div className="text-sm font-bold text-gray-800">{stats.totalProducts} items</div>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <div>
                <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Completeness</div>
                <div className="text-sm font-bold text-emerald-600">{stats.averageCompleteness}%</div>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <div>
                <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Time Saved</div>
                <div className="text-sm font-bold text-amber-600">{stats.timeSavedHours} hrs</div>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <button onClick={onOpenExport} className="btn-emerald text-sm px-4 py-2 rounded-xl">
            <Download className="w-4 h-4" /> Export PIM
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? TAB_ACTIVE_STYLES[tab.color]
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
