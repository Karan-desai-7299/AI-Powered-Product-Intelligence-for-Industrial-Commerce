import React, { useState } from 'react';
import type { IndustrialProduct, CatalogHealthStats } from '../types/product';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { BarChart3, Sparkles, Copy, Check, ShieldCheck, Zap, Layers } from 'lucide-react';

interface CatalogAnalyticsProps {
  stats: CatalogHealthStats;
  product: IndustrialProduct;
}

export const CatalogAnalytics: React.FC<CatalogAnalyticsProps> = ({ stats, product }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const commerce = product.enrichedCommerceData;
  const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'];

  const statCards = [
    { label: 'Total Catalog Items', value: stats.totalProducts, icon: <Layers className="w-6 h-6" />, color: 'indigo', textColor: 'text-indigo-700', bg: 'bg-indigo-50', border: 'border-indigo-100' },
    { label: 'Avg Catalog Health', value: `${stats.averageCompleteness}%`, icon: <ShieldCheck className="w-6 h-6" />, color: 'emerald', textColor: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { label: 'Total Attributes Extracted', value: stats.totalAttributesExtracted, icon: <Sparkles className="w-6 h-6" />, color: 'cyan', textColor: 'text-cyan-700', bg: 'bg-cyan-50', border: 'border-cyan-100' },
    { label: 'Engineering Hours Saved', value: `${stats.timeSavedHours} hrs`, icon: <Zap className="w-6 h-6" />, color: 'amber', textColor: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-100' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 tab-content">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        {statCards.map((s, i) => (
          <div key={i} className={`white-card p-5 flex items-center gap-4 card-hover`}>
            <div className={`p-3 rounded-2xl ${s.bg} ${s.textColor} border ${s.border}`}>{s.icon}</div>
            <div>
              <div className="text-xs font-medium text-gray-400">{s.label}</div>
              <div className={`text-2xl font-extrabold ${s.textColor}`}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts + Copy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart */}
        <div className="lg:col-span-5 white-card p-6">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-indigo-500" /> Category Health Breakdown
          </h3>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryBreakdown} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b' }} />
                <Bar dataKey="avgCompleteness" radius={[6, 6, 0, 0]}>
                  {stats.categoryBreakdown.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-gray-600">
            <span className="font-bold text-indigo-700">Catalog Audit:</span> Electric Motors 95.1% completeness; Process Sensors 97.0%. Ready for B2B portal syndication.
          </div>
        </div>

        {/* Commerce Copy */}
        <div className="lg:col-span-7 white-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="badge bg-indigo-100 text-indigo-700 border border-indigo-200 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Autonomous B2B Copywriter
              </span>
              <h3 className="text-base font-bold text-gray-800 mt-1">Commerce-Ready Product Intelligence Copy</h3>
            </div>
            <button
              onClick={() => copyToClipboard(JSON.stringify(commerce, null, 2), 'all')}
              className="btn-indigo text-xs px-3 py-2"
            >
              {copiedSection === 'all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSection === 'all' ? 'Copied!' : 'Copy All'}
            </button>
          </div>

          {commerce ? (
            <div className="space-y-4">
              {/* SEO Title */}
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">SEO Product Title</span>
                  <button onClick={() => copyToClipboard(commerce.seoTitle, 'title')}>
                    {copiedSection === 'title' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-gray-400 hover:text-gray-700" />}
                  </button>
                </div>
                <div className="text-sm font-semibold text-gray-800 font-mono">{commerce.seoTitle}</div>
              </div>

              {/* Short Description */}
              <div className="p-4 rounded-xl bg-cyan-50 border border-cyan-100">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-cyan-600 uppercase tracking-wider">E-Commerce Listing Summary</span>
                  <button onClick={() => copyToClipboard(commerce.shortDescription, 'desc')}>
                    {copiedSection === 'desc' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-gray-400 hover:text-gray-700" />}
                  </button>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{commerce.shortDescription}</p>
              </div>

              {/* Key Highlights */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-2">Technical Feature Highlights</span>
                <ul className="space-y-1.5">
                  {commerce.keyHighlights.map((hl, idx) => (
                    <li key={idx} className="text-xs text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />{hl}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applications & Maintenance */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block mb-2">Target Applications</span>
                  <div className="flex flex-wrap gap-1.5">
                    {commerce.applications.map((app, i) => (
                      <span key={i} className="badge bg-amber-100 text-amber-700">{app}</span>
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-100">
                  <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block mb-2">Safety & Maintenance</span>
                  <p className="text-xs text-gray-600 leading-snug">{commerce.maintenanceNotes}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 text-sm">
              No commerce copy generated yet. Run Autonomous Ingestion to build copy.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
