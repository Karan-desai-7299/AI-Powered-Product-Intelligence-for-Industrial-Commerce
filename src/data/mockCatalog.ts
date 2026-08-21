import type { IndustrialProduct, CatalogHealthStats } from '../types/product';

export const INITIAL_PRODUCTS: IndustrialProduct[] = [
  {
    id: 'prod-001',
    sku: 'IND-MOT-3KW-IE3',
    name: '3-Phase Heavy Industrial Induction Motor 3.0kW',
    manufacturer: 'Siemens Industrial Automation',
    modelNumber: '1LE1001-1DB23-4AA4',
    category: 'Electric Motors & Drives',
    unspscCode: '26101100',
    unspscName: 'Electric Motors',
    etimClass: 'EC001851',
    etimClassName: 'Three-Phase Electric Motor',
    schemaType: 'https://schema.org/Product',
    status: 'in_review',
    completenessScore: 92,
    qualityScore: 95,
    standards: ['IEC 60034-1', 'ISO 9001', 'CE', 'RoHS', 'UL 1004-1'],
    attributes: {
      power_rating: {
        key: 'power_rating',
        label: 'Rated Power',
        value: 3.0,
        unit: 'kW',
        category: 'electrical',
        confidence: 99,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Nominal Rated Output Power: 3.0 kW (4.0 HP) @ 50 Hz CONTINUOUS S1 DUTY',
          page: 1,
          boundingBox: { x: 12, y: 18, w: 38, h: 6 },
          explanation: 'Extracted directly from technical rating table page 1.'
        },
        validationStatus: 'valid'
      },
      rated_voltage: {
        key: 'rated_voltage',
        label: 'Rated Voltage',
        value: '400 / 690 V (Delta/Star)',
        category: 'electrical',
        confidence: 96,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Operating Voltage Range: 400V D / 690V Y +/- 10% 50Hz',
          page: 1,
          boundingBox: { x: 12, y: 26, w: 42, h: 5 },
          explanation: 'Matched standardized 400V European 3-Phase grid standard.'
        },
        validationStatus: 'valid'
      },
      rated_speed: {
        key: 'rated_speed',
        label: 'Rated Speed',
        value: 1450,
        unit: 'RPM',
        category: 'mechanical',
        confidence: 98,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Full Load Speed: 1450 rpm at 50 Hz rated frequency',
          page: 1,
          boundingBox: { x: 55, y: 18, w: 35, h: 5 }
        },
        validationStatus: 'valid'
      },
      efficiency_class: {
        key: 'efficiency_class',
        label: 'Energy Efficiency Class',
        value: 'IE3 Premium Efficiency',
        category: 'electrical',
        confidence: 95,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Energy Efficiency Standard: IEC 60034-30-1 IE3 (87.7% @ full load)',
          page: 1,
          boundingBox: { x: 55, y: 25, w: 38, h: 5 }
        },
        validationStatus: 'valid'
      },
      frame_size: {
        key: 'frame_size',
        label: 'IEC Frame Size',
        value: '100L',
        category: 'mechanical',
        confidence: 94,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Frame Designation: IEC 100L Aluminium Housing B3 Foot Mounting',
          page: 2,
          boundingBox: { x: 10, y: 40, w: 40, h: 6 }
        },
        validationStatus: 'valid'
      },
      ip_protection: {
        key: 'ip_protection',
        label: 'Ingress Protection',
        value: 'IP55',
        category: 'environmental',
        confidence: 97,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Degree of Protection: IP55 EN 60034-5 Dust & Jet Water Resistant',
          page: 2,
          boundingBox: { x: 54, y: 40, w: 38, h: 5 }
        },
        validationStatus: 'valid'
      },
      rated_torque: {
        key: 'rated_torque',
        label: 'Full Load Torque (Calculated)',
        value: 19.76,
        unit: 'N·m',
        category: 'mechanical',
        confidence: 88,
        confidenceLevel: 'derived',
        source: {
          type: 'physics_infill',
          snippet: 'Calculated using Physics Formula: T = (9550 * 3.0 kW) / 1450 RPM = 19.758 N·m',
          explanation: 'Parameter missing from raw text; physics engine automatically inferred torque from Power & RPM.'
        },
        validationStatus: 'valid'
      },
      full_load_current: {
        key: 'full_load_current',
        label: 'Rated Current (400V)',
        value: 6.2,
        unit: 'A',
        category: 'electrical',
        confidence: 91,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Rated Current IN at 400V Delta: 6.2 A',
          page: 1,
          boundingBox: { x: 12, y: 33, w: 30, h: 5 }
        },
        validationStatus: 'valid'
      },
      operating_temp_max: {
        key: 'operating_temp_max',
        label: 'Max Ambient Temperature',
        value: 40,
        unit: '°C',
        category: 'environmental',
        confidence: 82,
        confidenceLevel: 'medium',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Ambient Operating Range: -20°C to +40°C Class F Insulation (155°C)',
          page: 2,
          boundingBox: { x: 54, y: 48, w: 40, h: 5 }
        },
        validationStatus: 'valid'
      },
      weight: {
        key: 'weight',
        label: 'Net Weight',
        value: 23.5,
        unit: 'kg',
        category: 'dimensional',
        confidence: 89,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Gross Weight: 25.0 kg / Net Weight: 23.5 kg',
          page: 3,
          boundingBox: { x: 15, y: 70, w: 30, h: 5 }
        },
        validationStatus: 'valid'
      }
    },
    derivedAttributes: ['rated_torque'],
    provenanceDocument: {
      title: 'Siemens 1LE1001 Technical Datasheet & Dimensional Spec Sheet',
      type: 'pdf',
      fileName: 'Siemens_1LE1001_Datasheet.pdf',
      uploadDate: '2026-08-19',
      rawTextSnippet: `SIEMENS INDUSTRIAL AUTOMATION - PRODUCT SPECIFICATION SHEET
Model: 1LE1001-1DB23-4AA4 | SKU: IND-MOT-3KW-IE3
========================================================================
SECTION 1: ELECTRICAL SPECIFICATIONS
Nominal Rated Output Power: 3.0 kW (4.0 HP) @ 50 Hz CONTINUOUS S1 DUTY
Operating Voltage Range: 400V D / 690V Y +/- 10% 50Hz
Rated Current IN at 400V Delta: 6.2 A
Energy Efficiency Standard: IEC 60034-30-1 IE3 (87.7% @ full load)
Power Factor (Cos phi): 0.82
Number of Poles: 4 Pole Construction

SECTION 2: MECHANICAL & STRUCTURAL
Full Load Speed: 1450 rpm at 50 Hz rated frequency
Frame Designation: IEC 100L Aluminium Housing B3 Foot Mounting
Degree of Protection: IP55 EN 60034-5 Dust & Jet Water Resistant
Cooling Method: IC411 Totally Enclosed Fan Cooled (TEFC)
Bearing Type: Deep Groove Ball Bearings 6206-2ZC3 Front / Rear

SECTION 3: ENVIRONMENTAL & COMPLIANCE
Ambient Operating Range: -20°C to +40°C Class F Insulation (155°C)
Certifications: CE Mark, RoHS Directive 2011/65/EU, UL Recognized 1004-1
Gross Weight: 25.0 kg / Net Weight: 23.5 kg
Dimensions: L: 395mm | W: 198mm | H: 252mm`,
      highlights: [
        { id: 'h1', attributeKey: 'power_rating', text: '3.0 kW (4.0 HP)', page: 1, bbox: { x: 12, y: 18, w: 38, h: 6 } },
        { id: 'h2', attributeKey: 'rated_voltage', text: '400V D / 690V Y', page: 1, bbox: { x: 12, y: 26, w: 42, h: 5 } },
        { id: 'h3', attributeKey: 'rated_speed', text: '1450 rpm', page: 1, bbox: { x: 55, y: 18, w: 35, h: 5 } },
        { id: 'h4', attributeKey: 'efficiency_class', text: 'IE3 (87.7%)', page: 1, bbox: { x: 55, y: 25, w: 38, h: 5 } },
        { id: 'h5', attributeKey: 'frame_size', text: 'IEC 100L Aluminium', page: 2, bbox: { x: 10, y: 40, w: 40, h: 6 } },
        { id: 'h6', attributeKey: 'ip_protection', text: 'IP55 EN 60034-5', page: 2, bbox: { x: 54, y: 40, w: 38, h: 5 } }
      ]
    },
    compatibleParts: [
      {
        id: 'comp-vfd-01',
        sku: 'VFD-SINAMICS-G120C',
        name: 'Siemens SINAMICS G120C 4.0kW Frequency Inverter',
        relationType: 'vfd_controller',
        compatibilityConfidence: 99,
        notes: 'Direct 400V VFD match with full motor vector control profile preset.'
      },
      {
        id: 'comp-flange-01',
        sku: 'FLG-100L-B5',
        name: 'IEC 100L B5 Standard Mounting Flange Adapter',
        relationType: 'mating_flange',
        compatibilityConfidence: 97,
        notes: 'Converts B3 foot mount to B5 flange mount for direct gearbox coupling.'
      },
      {
        id: 'comp-repl-01',
        sku: 'ABB-M3AA100L-4P',
        name: 'ABB M3AA 100L 3kW IE3 Alternative Motor',
        relationType: 'replacement',
        compatibilityConfidence: 94,
        notes: 'Exact physical shaft diameter & mounting bolt pattern dimensional replacement.'
      }
    ],
    enrichedCommerceData: {
      seoTitle: 'Siemens 3.0kW 3-Phase Induction Motor | 400V 1450RPM IE3 IP55 100L Frame',
      shortDescription: 'Industrial-grade Siemens 3-Phase 3.0kW Premium IE3 Efficiency Motor designed for continuous duty (S1) in manufacturing, conveyor systems, and pump drives.',
      keyHighlights: [
        'High-efficiency IE3 rating reduces continuous energy consumption by up to 6.5%',
        'Rugged IP55 dust and water jet enclosure for harsh factory environments',
        'Die-cast aluminium housing with 100L frame size and IEC standardized B3 foot mount',
        'Thermal class F insulation system rated for up to 155°C operating threshold'
      ],
      applications: ['Conveyor Drives', 'Industrial Pumps', 'HVAC Blowers', 'Machine Tools', 'Compressor Units'],
      maintenanceNotes: 'Inspect bearing lubrication every 4,000 operating hours. Ensure IC411 fan shroud is free of debris accumulation.',
      safetyWarnings: ['Isolate 400V electrical power feed prior to terminal box maintenance', 'Ensure proper grounding bond to frame Earth lug'],
      suggestedTags: ['Induction Motor', '3-Phase', 'IE3 Efficiency', 'Siemens', '400V', 'IP55', '3kW']
    }
  },
  {
    id: 'prod-002',
    sku: 'PMP-CENT-50L-SS316',
    name: 'Grundfos Stainless Steel Multistage Centrifugal Pump',
    manufacturer: 'Grundfos Pumps',
    modelNumber: 'CR 15-3 A-F-A-E-HQQE',
    category: 'Pumps & Fluid Handling',
    unspscCode: '40151503',
    unspscName: 'Centrifugal Pumps',
    etimClass: 'EC011409',
    etimClassName: 'Standard Centrifugal Pump',
    schemaType: 'https://schema.org/Product',
    status: 'validated',
    completenessScore: 96,
    qualityScore: 98,
    standards: ['ISO 9906', 'NSF 61', 'CE', 'ATEX Zone 2'],
    attributes: {
      flow_rate_max: {
        key: 'flow_rate_max',
        label: 'Max Flow Rate',
        value: 18.0,
        unit: 'm³/h',
        category: 'mechanical',
        confidence: 98,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Nominal Flow Q: 15 m³/h | Maximum Operating Flow Qmax: 18.0 m³/h',
          page: 1,
          boundingBox: { x: 10, y: 20, w: 40, h: 5 }
        },
        validationStatus: 'valid'
      },
      head_max: {
        key: 'head_max',
        label: 'Max Discharge Head',
        value: 48.5,
        unit: 'm',
        category: 'mechanical',
        confidence: 96,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Head at nominal flow: 36 m | Max Pump Discharge Head: 48.5 meters water column',
          page: 1,
          boundingBox: { x: 52, y: 20, w: 42, h: 5 }
        },
        validationStatus: 'valid'
      },
      wetted_material: {
        key: 'wetted_material',
        label: 'Impeller & Wetted Parts Material',
        value: 'Stainless Steel AISI 316 (EN 1.4401)',
        category: 'mechanical',
        confidence: 99,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Impeller, Chamber & Outer Sleeve: Stainless Steel DIN W.-Nr. 1.4401 / AISI 316',
          page: 2,
          boundingBox: { x: 10, y: 35, w: 45, h: 6 }
        },
        validationStatus: 'valid'
      },
      motor_power: {
        key: 'motor_power',
        label: 'Coupled Motor Power',
        value: 4.0,
        unit: 'kW',
        category: 'electrical',
        confidence: 95,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Integrated MG 112MB 3-Phase Motor Power Rating: 4.0 kW 2-Pole 2900 RPM',
          page: 1,
          boundingBox: { x: 10, y: 28, w: 40, h: 5 }
        },
        validationStatus: 'valid'
      },
      max_pressure: {
        key: 'max_pressure',
        label: 'Max Operating Pressure',
        value: 16,
        unit: 'bar',
        category: 'mechanical',
        confidence: 94,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Maximum Allowable Operating Pressure PN: 16 bar at 120°C liquid temp',
          page: 2,
          boundingBox: { x: 55, y: 35, w: 38, h: 5 }
        },
        validationStatus: 'valid'
      },
      fluid_temp_range: {
        key: 'fluid_temp_range',
        label: 'Liquid Temperature Range',
        value: '-20°C to +120°C',
        category: 'environmental',
        confidence: 93,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Liquid Temp Range: -20 °C .. 120 °C with HQQE Silicon Carbide seal',
          page: 2,
          boundingBox: { x: 10, y: 44, w: 42, h: 5 }
        },
        validationStatus: 'valid'
      },
      hydraulic_efficiency: {
        key: 'hydraulic_efficiency',
        label: 'Hydraulic Efficiency (Calculated)',
        value: 71.4,
        unit: '%',
        category: 'mechanical',
        confidence: 86,
        confidenceLevel: 'derived',
        source: {
          type: 'physics_infill',
          snippet: 'Derived via Hydraulic Power Equation: P_hyd = (Q * H * g * rho) / P_shaft',
          explanation: 'Derived from flow rate 15 m³/h and head 36m against 4kW input power.'
        },
        validationStatus: 'valid'
      }
    },
    derivedAttributes: ['hydraulic_efficiency'],
    provenanceDocument: {
      title: 'Grundfos CR 15 Vertical Multistage Centrifugal Pump Data Sheet',
      type: 'pdf',
      fileName: 'Grundfos_CR15_DataSheet.pdf',
      uploadDate: '2026-08-18',
      rawTextSnippet: `GRUNDFOS PUMPS DATA SHEET - CR 15-3 A-F-A-E-HQQE
SKU: PMP-CENT-50L-SS316 | UNSPSC: 40151503
========================================================================
PERFORMANCE DATA:
Nominal Flow Q: 15 m³/h | Maximum Operating Flow Qmax: 18.0 m³/h
Head at nominal flow: 36 m | Max Pump Discharge Head: 48.5 meters water column
Integrated MG 112MB 3-Phase Motor Power Rating: 4.0 kW 2-Pole 2900 RPM
Voltage: 380-415V 50Hz 3-Phase | Full load current: 7.9 A

MATERIALS & CONSTRUCTION:
Impeller, Chamber & Outer Sleeve: Stainless Steel DIN W.-Nr. 1.4401 / AISI 316
Shaft Seal: HQQE Mechanical Seal (Silicon Carbide / Silicon Carbide / EPDM)
Baseplate & Pump Head: Cast Iron EN-GJL-200 with protective epoxy coating
Pipe connection: DIN Flange DN 50

OPERATING CONDITIONS:
Maximum Allowable Operating Pressure PN: 16 bar at 120°C liquid temp
Liquid Temp Range: -20 °C .. 120 °C with HQQE Silicon Carbide seal
Certifications: ISO 9906 Annex A, NSF 61 Drinking Water Approval, CE, ATEX`,
      highlights: [
        { id: 'h201', attributeKey: 'flow_rate_max', text: '18.0 m³/h', page: 1, bbox: { x: 10, y: 20, w: 40, h: 5 } },
        { id: 'h202', attributeKey: 'head_max', text: '48.5 meters', page: 1, bbox: { x: 52, y: 20, w: 42, h: 5 } },
        { id: 'h203', attributeKey: 'wetted_material', text: 'AISI 316', page: 2, bbox: { x: 10, y: 35, w: 45, h: 6 } }
      ]
    },
    compatibleParts: [
      {
        id: 'comp-seal-01',
        sku: 'SEAL-CR15-HQQE',
        name: 'Grundfos Original Cartridge Shaft Seal HQQE',
        relationType: 'seal_kit',
        compatibilityConfidence: 100,
        notes: 'OEM replacement mechanical shaft seal kit with EPDM O-rings.'
      },
      {
        id: 'comp-flange-dn50',
        sku: 'FLG-DN50-PN16-SS',
        name: 'DN50 PN16 Stainless Steel Welding Neck Counter Flange Set',
        relationType: 'mating_flange',
        compatibilityConfidence: 98,
        notes: 'Matches DIN DN50 4-bolt piping configuration.'
      }
    ],
    enrichedCommerceData: {
      seoTitle: 'Grundfos CR 15-3 Stainless Steel Vertical Centrifugal Pump 4.0kW 18m³/h',
      shortDescription: 'Heavy-duty vertical multistage centrifugal pump crafted with AISI 316 stainless steel wetted components for industrial water treatment and chemical process transfer.',
      keyHighlights: [
        'Vertical inline design allows installation in compact piping runs',
        'Corrosion-resistant AISI 316 stainless steel impeller and fluid chamber construction',
        'High-durability HQQE silicon carbide cartridge mechanical seal prevents leakage',
        'Certified NSF 61 approval for potable drinking water installations'
      ],
      applications: ['Boiler Feedwater', 'Water Treatment (RO)', 'Industrial Washers', 'Cooling Systems', 'Chemical Transfer'],
      maintenanceNotes: 'Check mechanical seal flush port monthly. Inspect pump motor coupling rubber inserts during annual turnarounds.',
      safetyWarnings: ['Do not run pump dry; flush fluid lines prior to initial motor energization'],
      suggestedTags: ['Grundfos', 'Centrifugal Pump', 'Stainless Steel', 'AISI 316', 'Multistage', 'DN50']
    }
  },
  {
    id: 'prod-003',
    sku: 'SEN-PRESS-10BAR-420MA',
    name: 'Industrial Smart Pressure Transmitter 0-10 Bar HART',
    manufacturer: 'Endress+Hauser Industrial Sensors',
    modelNumber: 'PMC51-AA11JA1HGB1',
    category: 'Process Sensors & Automation',
    unspscCode: '41112404',
    unspscName: 'Pressure Transmitters',
    etimClass: 'EC001428',
    etimClassName: 'Pressure Transmitter Process',
    schemaType: 'https://schema.org/Product',
    status: 'published',
    completenessScore: 98,
    qualityScore: 99,
    standards: ['HART 7', 'SIL 2', 'ATEX Ex ia', 'IP67 / IP68', 'IEC 61508'],
    attributes: {
      pressure_range: {
        key: 'pressure_range',
        label: 'Measuring Range',
        value: '0 to 10 bar (Relative / Gauge)',
        category: 'mechanical',
        confidence: 99,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Calibrated Span: 0...10 bar gauge (0...1.0 MPa / 0...145 psi)',
          page: 1,
          boundingBox: { x: 12, y: 15, w: 40, h: 5 }
        },
        validationStatus: 'valid'
      },
      output_signal: {
        key: 'output_signal',
        label: 'Analog & Digital Output',
        value: '4-20 mA HART 7 Protocol',
        category: 'electrical',
        confidence: 98,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Signal Output: 2-wire 4 to 20 mA with digital HART rev 7 communication protocol',
          page: 1,
          boundingBox: { x: 12, y: 22, w: 45, h: 5 }
        },
        validationStatus: 'valid'
      },
      accuracy: {
        key: 'accuracy',
        label: 'Reference Accuracy',
        value: '±0.075%',
        category: 'general',
        confidence: 97,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Reference Measurement Accuracy: +/- 0.075% of set span (Platinum Class)',
          page: 1,
          boundingBox: { x: 55, y: 15, w: 38, h: 5 }
        },
        validationStatus: 'valid'
      },
      diaphragm_material: {
        key: 'diaphragm_material',
        label: 'Process Isolating Diaphragm',
        value: 'Ceramic Ceraphire 99.9% Al2O3',
        category: 'mechanical',
        confidence: 95,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Sensor Cell: Dry Ceramic Isolating Diaphragm Ceraphire 99.9% High Purity Alumina',
          page: 2,
          boundingBox: { x: 10, y: 30, w: 48, h: 6 }
        },
        validationStatus: 'valid'
      },
      supply_voltage: {
        key: 'supply_voltage',
        label: 'Power Supply Voltage',
        value: '11.5 to 45 V DC',
        category: 'electrical',
        confidence: 94,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Loop Supply Voltage: 11.5 VDC to 45 VDC (Ex ia: 11.5 to 30 VDC)',
          page: 2,
          boundingBox: { x: 55, y: 30, w: 40, h: 5 }
        },
        validationStatus: 'valid'
      },
      protection_rating: {
        key: 'protection_rating',
        label: 'Enclosure Protection',
        value: 'IP66 / IP67 / IP68 NEMA 4X/6P',
        category: 'environmental',
        confidence: 98,
        confidenceLevel: 'high',
        source: {
          type: 'datasheet_pdf',
          snippet: 'Housing Protection Class: IP66 / IP67 / IP68 (1.8m water 24h) NEMA 4X / 6P',
          page: 2,
          boundingBox: { x: 10, y: 40, w: 45, h: 5 }
        },
        validationStatus: 'valid'
      }
    },
    derivedAttributes: [],
    provenanceDocument: {
      title: 'Endress+Hauser Cerabar M PMC51 Technical Information',
      type: 'pdf',
      fileName: 'EH_PMC51_TechnicalInfo.pdf',
      uploadDate: '2026-08-15',
      rawTextSnippet: `ENDRESS+HAUSER CERABAR M PMC51 PRESSURE TRANSMITTER
========================================================================
TECHNICAL DATA OVERVIEW:
Calibrated Span: 0...10 bar gauge (0...1.0 MPa / 0...145 psi)
Signal Output: 2-wire 4 to 20 mA with digital HART rev 7 communication protocol
Reference Measurement Accuracy: +/- 0.075% of set span (Platinum Class)

SENSOR SPECIFICATIONS:
Sensor Cell: Dry Ceramic Isolating Diaphragm Ceraphire 99.9% High Purity Alumina
Process Connection: G 1/2 A ISO 228 Threaded Stainless Steel 316L
Loop Supply Voltage: 11.5 VDC to 45 VDC (Ex ia: 11.5 to 30 VDC)
Housing Protection Class: IP66 / IP67 / IP68 (1.8m water 24h) NEMA 4X / 6P
Safety Rating: SIL 2 / SIL 3 certified according to IEC 61508`,
      highlights: [
        { id: 'h301', attributeKey: 'pressure_range', text: '0...10 bar', page: 1, bbox: { x: 12, y: 15, w: 40, h: 5 } },
        { id: 'h302', attributeKey: 'output_signal', text: '4 to 20 mA HART', page: 1, bbox: { x: 12, y: 22, w: 45, h: 5 } }
      ]
    },
    compatibleParts: [
      {
        id: 'comp-modbus-gateway',
        sku: 'GW-HART-MODBUS',
        name: 'Smart HART to Modbus RTU Signal Gateway converter',
        relationType: 'vfd_controller',
        compatibilityConfidence: 96,
        notes: 'Translates HART telemetry variables to SCADA PLC Modbus register maps.'
      }
    ],
    enrichedCommerceData: {
      seoTitle: 'Endress+Hauser Cerabar PMC51 Pressure Transmitter 0-10 Bar HART SIL2 IP68',
      shortDescription: 'High-precision smart digital pressure transmitter with ultra-durable Ceraphire ceramic diaphragm and HART 7 protocol for critical process industries.',
      keyHighlights: [
        'Ultra-resistant 99.9% pure ceramic Ceraphire diaphragm withstands extreme pressure surges',
        'Integrated HART 7 protocol enables remote digital calibration and predictive diagnostics',
        'Functional safety SIL 2 / SIL 3 certification for hazardous emergency shutdown systems',
        'Hermetically sealed IP68 enclosure for harsh outdoor and submerged process plants'
      ],
      applications: ['Chemical Processing', 'Oil & Gas Refining', 'Pharma Cleanrooms', 'Water Distribution SCADA'],
      maintenanceNotes: 'Perform zero point calibration annually via HART handheld communicator or FieldCare software.',
      safetyWarnings: ['Ensure intrinsic safety barrier installed when deploying in ATEX Ex ia zones'],
      suggestedTags: ['Pressure Transmitter', 'HART', 'Endress Hauser', 'Ceramic Sensor', 'SIL2', '4-20mA']
    }
  }
];

export const INITIAL_HEALTH_STATS: CatalogHealthStats = {
  totalProducts: 48,
  averageCompleteness: 94.2,
  validatedPercentage: 87.5,
  totalAttributesExtracted: 642,
  timeSavedHours: 185,
  categoryBreakdown: [
    { name: 'Electric Motors & Drives', count: 18, avgCompleteness: 95.1 },
    { name: 'Pumps & Fluid Handling', count: 12, avgCompleteness: 93.8 },
    { name: 'Process Sensors & Automation', count: 10, avgCompleteness: 97.0 },
    { name: 'Valves & Actuators', count: 8, avgCompleteness: 91.2 }
  ]
};
