import React, { useState } from 'react';
import type { IndustrialProduct } from '../types/product';
import { Share2, Info, ArrowUpRight } from 'lucide-react';

interface KnowledgeGraphViewerProps {
  product: IndustrialProduct;
}

export const KnowledgeGraphViewer: React.FC<KnowledgeGraphViewerProps> = ({ product }) => {
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    title: string;
    type: 'product' | 'taxonomy' | 'standard' | 'part';
    details: string;
    confidence?: number;
  }>({
    id: product.id,
    title: product.name,
    type: 'product',
    details: `Central Product Intelligence Node. SKU: ${product.sku}`
  });

  const [filterType, setFilterType] = useState<'all' | 'compatible' | 'standards'>('all');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 tab-content">
      {/* Header Banner */}
      <div className="white-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 p-6 bg-gradient-to-r from-cyan-50 via-white to-sky-50 border border-cyan-100">
        <div>
          <span className="badge bg-cyan-100 text-cyan-700 border border-cyan-200 mb-2">
            <Share2 className="w-3.5 h-3.5" /> Product Knowledge Graph Network
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900">
            Interactive Industrial Compatibility & Standards Graph
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Visualize relationships between ETIM taxonomies, regulatory compliance standards, mating accessories, and VFD controllers.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1.5 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'all' ? 'bg-cyan-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            All Relations
          </button>
          <button
            onClick={() => setFilterType('compatible')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'compatible' ? 'bg-cyan-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Compatible Parts
          </button>
          <button
            onClick={() => setFilterType('standards')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'standards' ? 'bg-cyan-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Standards
          </button>
        </div>
      </div>

      {/* Main Visualizer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SVG Graph Canvas Container */}
        <div className="lg:col-span-8 white-card p-6 relative overflow-hidden min-h-[500px] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Interactive SVG Node Link Visualizer */}
          <svg className="w-full h-[460px] relative z-10">
            {/* Center Node (Main Product) */}
            <g
              transform="translate(380, 230)"
              className="cursor-pointer"
              onClick={() =>
                setSelectedNode({
                  id: product.id,
                  title: product.name,
                  type: 'product',
                  details: `Primary industrial product specification node. UNSPSC: ${product.unspscCode}`
                })
              }
            >
              <circle r="46" className="fill-indigo-100 stroke-indigo-400 stroke-2 animate-pulse" />
              <circle r="36" className="fill-indigo-600 stroke-indigo-500 stroke-2" />
              <text textAnchor="middle" y="4" className="fill-white text-[11px] font-bold">
                {product.manufacturer.split(' ')[0]}
              </text>
            </g>

            {/* Link Lines & Nodes for Taxonomies */}
            {(filterType === 'all' || filterType === 'standards') && (
              <>
                <line x1="380" y1="230" x2="160" y2="100" className="stroke-cyan-400 stroke-2 stroke-dasharray-[4]" />
                <g
                  transform="translate(160, 100)"
                  className="cursor-pointer"
                  onClick={() =>
                    setSelectedNode({
                      id: 'etim-node',
                      title: `ETIM: ${product.etimClass}`,
                      type: 'taxonomy',
                      details: `Standardized Class: ${product.etimClassName}`
                    })
                  }
                >
                  <circle r="26" className="fill-cyan-500 stroke-cyan-600 stroke-2" />
                  <text textAnchor="middle" y="3" className="fill-white text-[10px] font-bold">
                    ETIM Class
                  </text>
                </g>

                <line x1="380" y1="230" x2="160" y2="340" className="stroke-cyan-400 stroke-2 stroke-dasharray-[4]" />
                <g
                  transform="translate(160, 340)"
                  className="cursor-pointer"
                  onClick={() =>
                    setSelectedNode({
                      id: 'unspsc-node',
                      title: `UNSPSC: ${product.unspscCode}`,
                      type: 'taxonomy',
                      details: `Classification: ${product.unspscName}`
                    })
                  }
                >
                  <circle r="26" className="fill-cyan-500 stroke-cyan-600 stroke-2" />
                  <text textAnchor="middle" y="3" className="fill-white text-[10px] font-bold">
                    UNSPSC
                  </text>
                </g>
              </>
            )}

            {/* Standards Nodes */}
            {(filterType === 'all' || filterType === 'standards') &&
              product.standards.slice(0, 3).map((std, i) => {
                const angle = (i * 50 - 40) * (Math.PI / 180);
                const x = 380 + Math.cos(angle) * 190;
                const y = 80 + Math.sin(angle) * 30;

                return (
                  <g key={std}>
                    <line x1="380" y1="230" x2={x} y2={y} className="stroke-emerald-300 stroke-2" />
                    <g
                      transform={`translate(${x}, ${y})`}
                      className="cursor-pointer"
                      onClick={() =>
                        setSelectedNode({
                          id: std,
                          title: `Standard: ${std}`,
                          type: 'standard',
                          details: `Regulatory Compliance Standard certified for international industrial markets.`
                        })
                      }
                    >
                      <rect x="-40" y="-14" width="80" height="28" rx="6" className="fill-emerald-500 stroke-emerald-600 stroke-1 hover:fill-emerald-600" />
                      <text textAnchor="middle" y="3" className="fill-white text-[10px] font-semibold">
                        {std}
                      </text>
                    </g>
                  </g>
                );
              })}

            {/* Compatible Parts Nodes */}
            {(filterType === 'all' || filterType === 'compatible') &&
              product.compatibleParts.map((part, i) => {
                const angle = (i * 70 + 20) * (Math.PI / 180);
                const x = 600 + Math.cos(angle) * 30;
                const y = 140 + i * 110;

                return (
                  <g key={part.id}>
                    <line x1="380" y1="230" x2={x} y2={y} className="stroke-indigo-400 stroke-2" />
                    <g
                      transform={`translate(${x}, ${y})`}
                      className="cursor-pointer"
                      onClick={() =>
                        setSelectedNode({
                          id: part.id,
                          title: part.name,
                          type: 'part',
                          details: part.notes,
                          confidence: part.compatibilityConfidence
                        })
                      }
                    >
                      <circle r="28" className="fill-violet-500 stroke-violet-600 stroke-2 hover:fill-violet-600" />
                      <text textAnchor="middle" y="3" className="fill-white text-[9px] font-bold">
                        {part.relationType.replace('_', ' ').toUpperCase()}
                      </text>
                    </g>
                  </g>
                );
              })}
          </svg>
        </div>

        {/* Node Detail Inspector Sidebar */}
        <div className="lg:col-span-4 white-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <Info className="w-5 h-5 text-cyan-500" /> Graph Node Details
              </h3>
              <span className="badge bg-gray-100 text-gray-600 capitalize">
                {selectedNode.type}
              </span>
            </div>

            <h4 className="text-lg font-bold text-gray-900 mb-2">
              {selectedNode.title}
            </h4>

            <p className="text-xs text-gray-600 leading-relaxed mb-5 bg-gray-50 p-4 rounded-xl border border-gray-200">
              {selectedNode.details}
            </p>

            {selectedNode.confidence && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-emerald-800">Compatibility Score</span>
                  <span className="text-xs font-bold text-emerald-600">{selectedNode.confidence}%</span>
                </div>
                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${selectedNode.confidence}%` }} />
                </div>
              </div>
            )}

            {/* List of Compatible Parts */}
            <div>
              <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Graph Compatible Accessories ({product.compatibleParts.length})
              </h5>
              <div className="space-y-2">
                {product.compatibleParts.map(part => (
                  <div
                    key={part.id}
                    onClick={() =>
                      setSelectedNode({
                        id: part.id,
                        title: part.name,
                        type: 'part',
                        details: part.notes,
                        confidence: part.compatibilityConfidence
                      })
                    }
                    className="p-3 rounded-xl bg-gray-50 border border-gray-200 hover:border-cyan-400 cursor-pointer transition-all flex items-center justify-between card-hover"
                  >
                    <div>
                      <div className="text-xs font-bold text-gray-800">{part.name}</div>
                      <div className="text-[10px] text-cyan-600 font-medium">
                        Relation: {part.relationType}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 text-[11px] text-gray-400">
            Node links generated using automated taxonomy graph matching algorithms.
          </div>
        </div>
      </div>
    </div>
  );
};
