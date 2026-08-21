import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import type { IndustrialProduct, CatalogHealthStats } from './types/product';
import { INITIAL_PRODUCTS, INITIAL_HEALTH_STATS } from './data/mockCatalog';
import { Header } from './components/Header';
import { IngestionStudio } from './components/IngestionStudio';
import { HITLValidationStudio } from './components/HITLValidationStudio';
import { KnowledgeGraphViewer } from './components/KnowledgeGraphViewer';
import { CatalogAnalytics } from './components/CatalogAnalytics';
import { RAGQueryAgent } from './components/RAGQueryAgent';
import { ExportModal } from './components/ExportModal';

import { UnilogBenchmarkStudio } from './components/UnilogBenchmarkStudio';

export function App() {
  const [products, setProducts] = useState<IndustrialProduct[]>(INITIAL_PRODUCTS);
  const [activeProductId, setActiveProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [activeTab, setActiveTab] = useState<'ingest' | 'hitl' | 'kg' | 'analytics' | 'rag' | 'unilog'>('ingest');
  const [isExportOpen, setIsExportOpen] = useState(false);

  const activeProduct = products.find(p => p.id === activeProductId) || products[0];

  // Dynamic Catalog Stats calculation
  const totalProducts = products.length;
  const avgCompleteness = Math.round(
    products.reduce((acc, p) => acc + p.completenessScore, 0) / (totalProducts || 1)
  );

  const stats: CatalogHealthStats = {
    ...INITIAL_HEALTH_STATS,
    totalProducts,
    averageCompleteness: avgCompleteness,
    totalAttributesExtracted: products.reduce(
      (acc, p) => acc + Object.keys(p.attributes).length,
      500
    )
  };

  const handleProductCreated = (newProd: IndustrialProduct) => {
    setProducts(prev => [newProd, ...prev]);
    setActiveProductId(newProd.id);
    setActiveTab('hitl');

    // Trigger visual celebrate animation
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleUpdateProduct = (updated: IndustrialProduct) => {
    setProducts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stats={stats}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Tab Views */}
      <main className="flex-1">
        {activeTab === 'ingest' && (
          <IngestionStudio
            onProductCreated={handleProductCreated}
            presetProducts={products}
            onSelectProduct={p => {
              setActiveProductId(p.id);
              setActiveTab('hitl');
            }}
          />
        )}

        {activeTab === 'hitl' && (
          <HITLValidationStudio
            product={activeProduct}
            onUpdateProduct={handleUpdateProduct}
          />
        )}

        {activeTab === 'kg' && (
          <KnowledgeGraphViewer product={activeProduct} />
        )}

        {activeTab === 'analytics' && (
          <CatalogAnalytics stats={stats} product={activeProduct} />
        )}

        {activeTab === 'rag' && (
          <RAGQueryAgent
            catalog={products}
            onSelectProduct={p => {
              setActiveProductId(p.id);
              setActiveTab('hitl');
            }}
          />
        )}

        {activeTab === 'unilog' && (
          <UnilogBenchmarkStudio currentProduct={activeProduct} />
        )}
      </main>

      {/* PIM Export Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        products={products}
        activeProduct={activeProduct}
      />
    </div>
  );
}

export default App;
