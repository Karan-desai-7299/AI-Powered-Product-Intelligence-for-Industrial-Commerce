import React, { useState } from 'react';
import type { IndustrialProduct } from '../types/product';
import { exportToJSONLD, exportToAkeneoCSV, exportToUnilog252CSV, downloadFile } from '../services/exportService';
import { X, Download, Copy, Check, FileCode, Database, Code, Table } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: IndustrialProduct[];
  activeProduct: IndustrialProduct;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, products, activeProduct }) => {
  const [format, setFormat] = useState<'jsonld' | 'unilog252' | 'akeneo' | 'etim'>('unilog252');
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  let exportContent = '';
  let fileName = '';
  let mimeType = '';

  if (format === 'unilog252') {
    exportContent = exportToUnilog252CSV(products);
    fileName = `Unilog_Delivery_Format_252Cols_${new Date().toISOString().split('T')[0]}.csv`;
    mimeType = 'text/csv';
  } else if (format === 'jsonld') {
    exportContent = exportToJSONLD(activeProduct);
    fileName = `${activeProduct.sku}_SchemaOrg.json`;
    mimeType = 'application/json';
  } else if (format === 'akeneo') {
    exportContent = exportToAkeneoCSV(products);
    fileName = `Catalog_Akeneo_Export_${new Date().toISOString().split('T')[0]}.csv`;
    mimeType = 'text/csv';
  } else if (format === 'etim') {
    const etimStructure = {
      bmeCatHeader: {
        catalogName: 'Industrial Product Intelligence Catalog',
        etimVersion: '8.0',
        generatedAt: new Date().toISOString()
      },
      products: products.map(p => ({
        sku: p.sku,
        etimClass: p.etimClass,
        etimClassName: p.etimClassName,
        unspsc: p.unspscCode,
        features: Object.values(p.attributes).map(a => ({
          fName: a.label,
          fValue: a.value,
          fUnit: a.unit || null
        }))
      }))
    };
    exportContent = JSON.stringify(etimStructure, null, 2);
    fileName = `Catalog_ETIM8_BMEcat.json`;
    mimeType = 'application/json';
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(exportContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadFile(exportContent, fileName, mimeType);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 border border-gray-200 relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md">
            <Download className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-gray-900">Export Commerce Product Intelligence</h3>
            <p className="text-xs text-gray-400">Syndicate validated specs to PIM platforms, B2B portals, and ETIM classifications.</p>
          </div>
        </div>

        {/* Format Switcher */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <button onClick={() => setFormat('unilog252')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              format === 'unilog252' ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-100' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
            }`}>
            <Table className="w-4 h-4" /> Unilog 252-Cols CSV
          </button>
          <button onClick={() => setFormat('jsonld')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              format === 'jsonld' ? 'bg-cyan-500 text-white border-cyan-500 shadow-md shadow-cyan-100' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
            }`}>
            <Code className="w-4 h-4" /> Schema.org JSON-LD
          </button>
          <button onClick={() => setFormat('akeneo')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              format === 'akeneo' ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-100' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
            }`}>
            <Database className="w-4 h-4" /> Akeneo PIM CSV
          </button>
          <button onClick={() => setFormat('etim')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              format === 'etim' ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-100' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
            }`}>
            <FileCode className="w-4 h-4" /> ETIM 8.0 BMEcat JSON
          </button>
        </div>

        {/* Preview Code View */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 max-h-80 overflow-y-auto mb-6">
          <pre className="font-mono text-xs text-emerald-700 whitespace-pre-wrap">
            {exportContent}
          </pre>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xs font-mono text-gray-400">{fileName}</span>
          <div className="flex items-center gap-3">
            <button onClick={handleCopy} className="btn-indigo text-xs px-4 py-2">
              {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {isCopied ? 'Copied!' : 'Copy Code'}
            </button>
            <button onClick={handleDownload} className="btn-emerald text-xs px-4 py-2">
              <Download className="w-4 h-4" /> Download File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
