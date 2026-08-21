import React, { useState } from 'react';
import type { IndustrialProduct } from '../types/product';
import { queryIndustrialCatalogRAG, type RAGQueryResult } from '../services/ragEngine';
import { MessageSquare, Send, Sparkles, Database, FileText, ArrowRight, ShieldCheck, Search } from 'lucide-react';

interface RAGQueryAgentProps {
  catalog: IndustrialProduct[];
  onSelectProduct: (product: IndustrialProduct) => void;
}

export const RAGQueryAgent: React.FC<RAGQueryAgentProps> = ({ catalog, onSelectProduct }) => {
  const [queryInput, setQueryInput] = useState('');
  const [queryResult, setQueryResult] = useState<RAGQueryResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const presetQueries = [
    'Find 3-phase IE3 premium efficiency motors',
    'Show Grundfos stainless steel centrifugal pumps',
    'Find SIL2 ATEX certified pressure sensors with HART 7',
    'Show products operating on 400V 3-phase power'
  ];

  const handleRunSearch = async (textToQuery?: string) => {
    const q = textToQuery || queryInput;
    if (!q.trim()) return;
    setIsSearching(true);
    try {
      const res = await queryIndustrialCatalogRAG(q, catalog);
      setQueryResult(res);
    } catch (err) {
      console.error('RAG query error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 tab-content">
      {/* Header Banner */}
      <div className="white-card p-6 mb-8 bg-gradient-to-r from-amber-50 via-white to-orange-50 border border-amber-100">
        <div className="max-w-3xl">
          <span className="badge bg-amber-100 text-amber-700 border border-amber-200 mb-3">
            <MessageSquare className="w-3.5 h-3.5" /> Industrial Spec RAG Vector Agent
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
            Conversational Technical Catalog & Specification Search
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Ask complex engineering questions in plain language. The agent searches across extracted technical parameters, ETIM standards, and raw datasheet text snippets with document citation provenance.
          </p>

          {/* Search Bar */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={queryInput}
                onChange={e => setQueryInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleRunSearch()}
                placeholder="e.g. Find 3kW motors with IP55 rating or ATEX zone certified pumps..."
                className="light-input pl-11"
              />
            </div>
            <button
              onClick={() => handleRunSearch()}
              disabled={isSearching || !queryInput.trim()}
              className="btn-amber"
            >
              <Send className="w-4 h-4" /> Ask RAG Agent
            </button>
          </div>

          {/* Preset Query Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-400">Try sample query:</span>
            {presetQueries.map((pq, idx) => (
              <button
                key={idx}
                onClick={() => { setQueryInput(pq); handleRunSearch(pq); }}
                className="px-3 py-1.5 bg-white hover:bg-amber-50 text-gray-600 hover:text-amber-700 border border-gray-200 hover:border-amber-300 rounded-xl text-xs font-medium transition-all"
              >
                {pq}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RAG Query Result Display */}
      {queryResult && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Answer */}
          <div className="lg:col-span-7 white-card p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" /> RAG Synthesized Technical Response
              </h3>
              <span className="badge bg-emerald-100 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" /> {queryResult.confidenceScore}% Confidence
              </span>
            </div>

            {/* Answer */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap mb-6">
              {queryResult.answer}
            </div>

            {/* Snippets */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-cyan-500" /> Retrieved Provenance Snippets ({queryResult.retrievedSnippets.length})
              </h4>
              <div className="space-y-3">
                {queryResult.retrievedSnippets.map((snip, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-gray-700">{snip.productName}</span>
                      <span className="badge bg-indigo-100 text-indigo-600">
                        {snip.attributeLabel}: {snip.value}
                      </span>
                    </div>
                    <p className="text-gray-400 italic text-[11px]">"{snip.sourceSnippet}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Matched Products */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-500" /> Recommended Product Profiles
            </h3>
            {queryResult.matchedProducts.map(p => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="white-card p-5 hover:border-indigo-300 cursor-pointer transition-all card-hover group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-gray-100 text-gray-500">SKU: {p.sku}</span>
                  <span className="text-xs font-bold text-emerald-600">{p.qualityScore}% Quality</span>
                </div>
                <h4 className="text-sm font-bold text-gray-800 group-hover:text-indigo-600 transition-colors mb-2">{p.name}</h4>
                <p className="text-xs text-gray-400 mb-4 line-clamp-2">{p.enrichedCommerceData?.shortDescription}</p>
                <div className="flex items-center justify-between text-xs text-indigo-500 font-semibold pt-2 border-t border-gray-100">
                  <span>Inspect Data Lineage</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
