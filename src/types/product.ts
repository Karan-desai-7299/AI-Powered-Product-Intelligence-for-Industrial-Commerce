export type AttributeCategory = 
  | 'electrical' 
  | 'mechanical' 
  | 'environmental' 
  | 'dimensional' 
  | 'compliance' 
  | 'general';

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'derived';

export type ProvenanceSourceType = 
  | 'datasheet_pdf' 
  | 'nameplate_ocr' 
  | 'text_prompt' 
  | 'physics_infill' 
  | 'kg_inference';

export interface ProvenanceSource {
  type: ProvenanceSourceType;
  snippet?: string;
  page?: number;
  boundingBox?: { x: number; y: number; w: number; h: number }; // percentage coords (0-100)
  explanation?: string;
}

export interface ProductAttribute {
  key: string;
  label: string;
  value: string | number | boolean;
  unit?: string;
  category: AttributeCategory;
  confidence: number; // 0-100
  confidenceLevel: ConfidenceLevel;
  source: ProvenanceSource;
  isEdited?: boolean;
  validationStatus: 'valid' | 'warning' | 'error';
  validationMessage?: string;
}

export interface CompatiblePart {
  id: string;
  sku: string;
  name: string;
  relationType: 'mating_flange' | 'vfd_controller' | 'replacement' | 'mounting_kit' | 'sensor_probe' | 'seal_kit';
  compatibilityConfidence: number;
  notes: string;
}

export interface EnrichedCommerceData {
  seoTitle: string;
  shortDescription: string;
  keyHighlights: string[];
  applications: string[];
  maintenanceNotes: string;
  safetyWarnings: string[];
  suggestedTags: string[];
}

export interface ProvenanceDocument {
  title: string;
  type: 'pdf' | 'image' | 'text';
  rawTextSnippet: string;
  fileName: string;
  uploadDate: string;
  highlights: Array<{
    id: string;
    attributeKey: string;
    text: string;
    page: number;
    bbox: { x: number; y: number; w: number; h: number };
  }>;
}

export interface IndustrialProduct {
  id: string;
  sku: string;
  name: string;
  manufacturer: string;
  modelNumber: string;
  category: string;
  unspscCode: string;
  unspscName: string;
  etimClass: string;
  etimClassName: string;
  schemaType: string;
  status: 'draft' | 'in_review' | 'validated' | 'published';
  completenessScore: number;
  qualityScore: number;
  attributes: Record<string, ProductAttribute>;
  derivedAttributes: string[];
  provenanceDocument: ProvenanceDocument;
  compatibleParts: CompatiblePart[];
  standards: string[];
  enrichedCommerceData?: EnrichedCommerceData;
}

export interface CatalogHealthStats {
  totalProducts: number;
  averageCompleteness: number;
  validatedPercentage: number;
  totalAttributesExtracted: number;
  timeSavedHours: number;
  categoryBreakdown: Array<{ name: string; count: number; avgCompleteness: number }>;
}
