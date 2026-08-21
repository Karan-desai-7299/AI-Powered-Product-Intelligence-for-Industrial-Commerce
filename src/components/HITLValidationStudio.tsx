import React, { useState } from 'react';
import type { IndustrialProduct, ProductAttribute, AttributeCategory } from '../types/product';
import { 
  CheckCircle, AlertTriangle, ShieldCheck, Eye, Edit3, Save, Search, 
  FileText, Sparkles, Check, ChevronRight, Layers, HelpCircle
} from 'lucide-react';

interface HITLValidationStudioProps {
  product: IndustrialProduct;
  onUpdateProduct: (updated: IndustrialProduct) => void;
}

export const HITLValidationStudio: React.FC<HITLValidationStudioProps> = ({
  product,
  onUpdateProduct
}) => {
  const [selectedAttributeKey, setSelectedAttributeKey] = useState<string>('power_rating');
  const [activeCategory, setActiveCategory] = useState<AttributeCategory | 'all'>('all');
  const [editingFieldKey, setEditingFieldKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [searchFilter, setSearchFilter] = useState('');

  const attributesList = Object.values(product.attributes);

  const categories: Array<{ id: AttributeCategory | 'all'; label: string }> = [
    { id: 'all', label: 'All Attributes' },
    { id: 'electrical', label: 'Electrical Specs' },
    { id: 'mechanical', label: 'Mechanical Specs' },
    { id: 'environmental', label: 'Environmental' },
    { id: 'dimensional', label: 'Dimensional' },
    { id: 'compliance', label: 'Compliance' }
  ];

  const filteredAttributes = attributesList.filter(attr => {
    const matchesCategory = activeCategory === 'all' || attr.category === activeCategory;
    const matchesSearch = attr.label.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          String(attr.value).toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedAttribute = product.attributes[selectedAttributeKey] || attributesList[0];

  const handleStartEdit = (attr: ProductAttribute) => {
    setEditingFieldKey(attr.key);
    setEditValue(String(attr.value));
  };

  const handleSaveEdit = (attrKey: string) => {
    const updatedAttributes = { ...product.attributes };
    if (updatedAttributes[attrKey]) {
      updatedAttributes[attrKey] = {
        ...updatedAttributes[attrKey],
        value: isNaN(Number(editValue)) ? editValue : Number(editValue),
        isEdited: true,
        confidence: 100,
        confidenceLevel: 'high',
        validationStatus: 'valid'
      };
    }

    // Recalculate completeness
    const totalAttrs = Object.keys(updatedAttributes).length;
    const editedCount = Object.values(updatedAttributes).filter(a => a.validationStatus === 'valid').length;
    const newQuality = Math.min(100, Math.round((editedCount / totalAttrs) * 100));

    onUpdateProduct({
      ...product,
      attributes: updatedAttributes,
      qualityScore: newQuality,
      status: newQuality > 90 ? 'validated' : 'in_review'
    });

    setEditingFieldKey(null);
  };

  const handleApproveAll = () => {
    const updatedAttributes = { ...product.attributes };
    Object.keys(updatedAttributes).forEach(k => {
      updatedAttributes[k].validationStatus = 'valid';
      updatedAttributes[k].confidence = 100;
    });

    onUpdateProduct({
      ...product,
      attributes: updatedAttributes,
      qualityScore: 100,
      status: 'validated'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 tab-content">
      {/* Top Banner Header */}
      <div className="white-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 p-6 bg-gradient-to-r from-violet-50 via-white to-indigo-50 border border-violet-100">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="badge bg-indigo-100 text-indigo-700 border border-indigo-200">UNSPSC: {product.unspscCode}</span>
            <span className="badge bg-cyan-100 text-cyan-700 border border-cyan-200">ETIM: {product.etimClass} ({product.etimClassName})</span>
            <span className={`badge ${
              product.status === 'validated' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
            }`}>Status: {product.status.replace('_', ' ')}</span>
          </div>

          <h2 className="text-xl font-extrabold text-gray-900">{product.name}</h2>
          <p className="text-xs text-gray-400 mt-1">
            Manufacturer: <span className="text-gray-700 font-medium">{product.manufacturer}</span> | Model: <span className="font-mono text-gray-700">{product.modelNumber}</span> | SKU: <span className="font-mono text-gray-700">{product.sku}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-gray-400">Quality Index</div>
            <div className="text-2xl font-extrabold text-emerald-600 flex items-center gap-1">
              <ShieldCheck className="w-6 h-6" /> {product.qualityScore}%
            </div>
          </div>
          <button onClick={handleApproveAll} className="btn-emerald">
            <CheckCircle className="w-4 h-4" /> Validate All Attributes
          </button>
        </div>
      </div>

      {/* Main Split Screen Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Document Provenance Viewer */}
        <div className="lg:col-span-5 white-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-500" /> Source Lineage Viewer
              </h3>
              <span className="text-xs text-gray-400 font-mono">{product.provenanceDocument.fileName}</span>
            </div>

            <div className="relative bg-gray-50 rounded-xl border border-gray-200 p-4 font-mono text-xs text-gray-700 leading-relaxed max-h-[540px] overflow-y-auto">
              <div className="mb-4 pb-3 border-b border-gray-200 text-[11px] text-gray-400 flex items-center justify-between">
                <span>Datasheet Upload: {product.provenanceDocument.uploadDate}</span>
                <span className="text-indigo-600 font-bold">100% OCR Precision</span>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-gray-700">
                {product.provenanceDocument.rawTextSnippet}
              </pre>

              {selectedAttribute && selectedAttribute.source && (
                <div className="mt-4 p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                      <Eye className="w-4 h-4" /> Data Lineage Provenance
                    </span>
                    <span className="badge bg-indigo-100 text-indigo-600">{selectedAttribute.source.type.replace('_', ' ')}</span>
                  </div>
                  <p className="text-xs text-indigo-800 font-medium mb-2">"{selectedAttribute.source.snippet}"</p>
                  <div className="text-[11px] text-indigo-500 italic">
                    {selectedAttribute.source.explanation || 'Verified match against engineering rating table.'}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 text-[11px] text-gray-400 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Click any attribute on the right to inspect its exact provenance snippet.
          </div>
        </div>

        {/* Right Side: Attribute Verification Table & Editor (7 cols) */}
        <div className="lg:col-span-7 white-card p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-48">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              <input type="text" value={searchFilter} onChange={e => setSearchFilter(e.target.value)}
                placeholder="Search specs..." className="light-input pl-8 text-xs py-2" />
            </div>
          </div>

          <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
            {filteredAttributes.map(attr => {
              const isSelected = selectedAttributeKey === attr.key;
              const isEditing = editingFieldKey === attr.key;

              let badgeCls = 'bg-emerald-100 text-emerald-700 border-emerald-200';
              if (attr.confidenceLevel === 'medium') badgeCls = 'bg-amber-100 text-amber-700 border-amber-200';
              if (attr.confidenceLevel === 'derived') badgeCls = 'bg-cyan-100 text-cyan-700 border-cyan-200';

              return (
                <div
                  key={attr.key}
                  onClick={() => setSelectedAttributeKey(attr.key)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isSelected ? 'border-indigo-300 bg-indigo-50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-gray-800">{attr.label}</span>
                      <span className={`badge border ${badgeCls}`}>
                        {attr.confidenceLevel === 'derived' ? 'Physics Infill' : `${attr.confidence}% Confidence`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <button onClick={e => { e.stopPropagation(); handleSaveEdit(attr.key); }}
                          className="btn-emerald text-xs px-3 py-1.5">
                          <Save className="w-3 h-3" /> Save
                        </button>
                      ) : (
                        <button onClick={e => { e.stopPropagation(); handleStartEdit(attr); }}
                          className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-700 transition-all">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    {isEditing ? (
                      <input type="text" value={editValue} onChange={e => setEditValue(e.target.value)}
                        className="light-input text-xs" autoFocus />
                    ) : (
                      <div className="text-base font-bold text-gray-900 font-mono">{String(attr.value)} {attr.unit || ''}</div>
                    )}
                    <span className="badge bg-gray-100 text-gray-500 capitalize">{attr.category}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
