import React, { useState } from 'react';
import { FileText, Camera, Upload, Sparkles, Check, ArrowRight, Database, Cpu, Activity, Zap } from 'lucide-react';
import type { IndustrialProduct } from '../types/product';
import { runGroqExtraction } from '../services/groqService';

interface IngestionStudioProps {
  onProductCreated: (product: IndustrialProduct) => void;
  presetProducts: IndustrialProduct[];
  onSelectProduct: (product: IndustrialProduct) => void;
}

export const IngestionStudio: React.FC<IngestionStudioProps> = ({
  onProductCreated,
  presetProducts,
  onSelectProduct
}) => {
  const [activeMode, setActiveMode] = useState<'text' | 'pdf' | 'ocr' | 'csv'>('pdf');
  const [inputText, setInputText] = useState(
    'Siemens 3-Phase Heavy Duty Motor 3.0kW (4HP) 400V Delta / 690V Star 50Hz 1450 RPM. Enclosure IP55 TEFC, Efficiency IE3. IEC 100L frame size B3 foot mounted.'
  );
  const [docTitle, setDocTitle] = useState('Siemens_3kW_Motor_Datasheet.pdf');
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const processingSteps = [
    'Scanning Document Layout & OCR Visual Tokens...',
    'Mapping Taxonomies (UNSPSC 26101100 & ETIM Class EC001851)...',
    'Extracting Technical Parameters (Power, Voltage, Speed, Enclosure)...',
    'Executing Engineering Physics Infill (Torque T = 9550×P/N)...',
    'Generating Lineage Provenance Bounding Boxes & Commerce Copy...'
  ];

  const handleRunExtraction = async () => {
    setIsProcessing(true);
    setStepIndex(0);
    const interval = setInterval(() => {
      setStepIndex(prev => {
        if (prev >= processingSteps.length - 1) { clearInterval(interval); return prev; }
        return prev + 1;
      });
    }, 450);
    try {
      const extracted = await runGroqExtraction(
        inputText, docTitle,
        activeMode === 'ocr' ? 'image' : activeMode === 'pdf' ? 'pdf' : 'text'
      );
      clearInterval(interval);
      setStepIndex(processingSteps.length - 1);
      setTimeout(() => { setIsProcessing(false); onProductCreated(extracted); }, 500);
    } catch (err) {
      console.error('Extraction error:', err);
      setIsProcessing(false);
    }
  };

  const modes = [
    { id: 'pdf' as const,  label: 'Technical Datasheet (PDF)',    icon: <FileText className="w-4 h-4" />,  color: 'indigo' },
    { id: 'ocr' as const,  label: 'Equipment Nameplate (OCR)',    icon: <Camera className="w-4 h-4" />,    color: 'amber'  },
    { id: 'text' as const, label: 'Unstructured Text Prompt',     icon: <Upload className="w-4 h-4" />,    color: 'cyan'   },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 tab-content">

      {/* Hero Banner */}
      <div className="white-card p-8 mb-8 bg-gradient-to-r from-indigo-50 via-white to-cyan-50 border border-indigo-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="badge bg-indigo-100 text-indigo-700 border border-indigo-200 mb-3">
              <Zap className="w-3 h-3" /> Autonomous Multi-Modal Ingestion
            </span>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2 tracking-tight">
              Transform Fragmented Datasheets into Commerce-Ready Intelligence
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Upload sparse specification sheets, legacy catalog fragments, or equipment nameplate photos. Our hybrid AI engine extracts structured parameters, maps ETIM/UNSPSC standards, runs physics parameter infill, and traces exact data lineage.
            </p>
          </div>

          {/* Presets */}
          <div className="flex flex-col gap-2 min-w-[200px]">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Load Catalog Sample</span>
            {presetProducts.map(p => (
              <button
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700 hover:text-indigo-700 text-xs font-medium transition-all card-hover"
              >
                <Database className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                {p.name.slice(0, 28)}...
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left: Input Panel */}
        <div className="lg:col-span-7 white-card p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-500" /> Select Input Mode
            </h3>

            {/* Mode Tabs */}
            <div className="flex gap-2 flex-wrap mb-6">
              {modes.map(m => (
                <button
                  key={m.id}
                  onClick={() => {
                    setActiveMode(m.id);
                    setDocTitle(
                      m.id === 'pdf' ? 'Siemens_3kW_Motor_Datasheet.pdf' :
                      m.id === 'ocr' ? 'Nameplate_OCR_Photo.png' :
                      'Raw_Spec_Prompt.txt'
                    );
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    activeMode === m.id
                      ? m.color === 'indigo' ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-100'
                      : m.color === 'amber'  ? 'bg-amber-400 text-white border-amber-400 shadow-md shadow-amber-100'
                      : 'bg-cyan-500 text-white border-cyan-500 shadow-md shadow-cyan-100'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {m.icon} {m.label}
                </button>
              ))}
            </div>

            {/* PDF Mode */}
            {activeMode === 'pdf' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-indigo-200 hover:border-indigo-400 bg-indigo-50/50 rounded-2xl p-6 text-center transition-all cursor-pointer">
                  <FileText className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700 mb-1">Simulated Datasheet PDF Scanner Active</div>
                  <p className="text-xs text-gray-400 mb-4">Ready to extract tables, vector curves, and technical text snippets.</p>
                  <input
                    type="text" value={docTitle} onChange={e => setDocTitle(e.target.value)}
                    className="light-input max-w-sm mx-auto text-center"
                    placeholder="Document File Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Specification Content:</label>
                  <textarea rows={6} value={inputText} onChange={e => setInputText(e.target.value)} className="light-input font-mono" />
                </div>
              </div>
            )}

            {/* OCR Mode */}
            {activeMode === 'ocr' && (
              <div className="space-y-4">
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex flex-col items-center">
                  <div className="relative w-full max-w-md h-40 bg-white rounded-xl border-2 border-amber-200 flex items-center justify-center overflow-hidden shadow-sm">
                    <div className="text-center p-4 border border-amber-300 bg-amber-50 rounded-lg">
                      <div className="text-xs font-bold text-amber-700 tracking-wider uppercase mb-1">SIEMENS 3-PHASE MOTOR NAMEPLATE</div>
                      <div className="text-[10px] font-mono text-gray-700">3.0 kW | 400V D / 690V Y | 1450 RPM | IP55</div>
                      <div className="text-[10px] font-mono text-gray-500 mt-1">EFF. IE3 | IEC 100L | S1 CONTINUOUS</div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-400/10 via-transparent to-amber-400/10 animate-pulse pointer-events-none" />
                  </div>
                  <span className="text-xs text-amber-600 mt-2 font-semibold">Vision Language Model OCR — Nameplate Parsing Ready</span>
                </div>
                <textarea rows={4} value={inputText} onChange={e => setInputText(e.target.value)} className="light-input font-mono" />
              </div>
            )}

            {/* Text Mode */}
            {activeMode === 'text' && (
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Paste Technical Spec String or Email Copy:</label>
                <textarea
                  rows={9} value={inputText} onChange={e => setInputText(e.target.value)} className="light-input font-mono"
                  placeholder="e.g. Grundfos CR 15 centrifugal pump 15m3/h flow 36m head 4.0kW stainless steel 316..."
                />
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="pulse-dot" />
              <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Hybrid AI Pipeline Active
            </div>
            <button
              onClick={handleRunExtraction}
              disabled={isProcessing || !inputText.trim()}
              className="btn-indigo"
            >
              {isProcessing ? (
                <><Activity className="w-4 h-4 animate-spin" /> Processing...</>
              ) : (
                <><Sparkles className="w-4 h-4" /> Run Autonomous Extraction <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </div>

        {/* Right: Pipeline Status */}
        <div className="lg:col-span-5 white-card p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-cyan-500" /> Pipeline Execution Status
            </h3>
            <p className="text-xs text-gray-400 mb-5">Track the step-by-step transformation from raw input into verified schema product intelligence.</p>

            <div className="space-y-3">
              {processingSteps.map((step, idx) => {
                const isDone = isProcessing ? idx < stepIndex : stepIndex > 0;
                const isCurrent = isProcessing && idx === stepIndex;
                return (
                  <div key={idx} className={`p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                    isCurrent ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                    : isDone   ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-gray-50 border-gray-100'
                  }`}>
                    <div className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                      isCurrent ? 'bg-indigo-500 text-white'
                      : isDone  ? 'bg-emerald-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-semibold ${
                        isCurrent ? 'text-indigo-700' : isDone ? 'text-emerald-700' : 'text-gray-400'
                      }`}>{step}</div>
                      {isCurrent && (
                        <div className="mt-1.5 h-1.5 w-full bg-indigo-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full animate-pulse w-3/4" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-auto p-4 rounded-xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-100 text-xs text-gray-600">
            <span className="font-bold text-indigo-700">Autonomous Compliance Check:</span> Generates ETIM 8.0 & UNSPSC v24 taxonomy mappings with physical attribute verification.
          </div>
        </div>
      </div>
    </div>
  );
};
