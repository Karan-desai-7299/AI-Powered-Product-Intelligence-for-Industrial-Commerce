export interface UnilogGroundTruthItem {
  id: string;
  partDesc: string;
  mfgPartNum: string;
  e1Brand: string;
  unilogBrand: string;
  partManuf: string;
  expectedClasspath: string;
  expectedInvoiceDesc: string; // <= 40 chars
  expectedMobileDesc: string;  // 60-80 chars
  expectedShortDesc: string;   // Title
  expectedLongDesc: string;
  expectedAttributes: Record<string, string>;
}

export const UNILOG_GROUND_TRUTH_SAMPLES: UnilogGroundTruthItem[] = [
  {
    id: 'unilog-001',
    partDesc: 'PDSH4816AF Dishwasher SS - Display Only',
    mfgPartNum: 'PDSH4816AF',
    e1Brand: 'FRIGIDAIRE',
    unilogBrand: '-- No Unilog Brand --',
    partManuf: 'Rheem Manufacturing',
    expectedClasspath: 'Appliances & Consumer Electronics > Kitchen Appliances > Built-In Dishwashers',
    expectedInvoiceDesc: 'DISHWASHER LEG 5 SST 120V 15A 50-1/4IN',
    expectedMobileDesc: 'Rheem Manufacturing FRIGIDAIRE, Dishwasher, Professional Series, PDSH4816AF',
    expectedShortDesc: 'FRIGIDAIRE® Professional Series PDSH4816AF Dishwasher With CleanBoost™, Leg Mounting, 5-Wash Cycle, Stainless Steel',
    expectedLongDesc: 'FRIGIDAIRE® Dishwasher With CleanBoost™, Professional Series, 5 Wash Cycles, 120 V, 15 A, Leg Mounting, 24 in W x 24-1/4 in D, 50-1/4 in Depth With Door Open, 47 dBA Sound Level, Stainless Steel',
    expectedAttributes: {
      'Brand': 'FRIGIDAIRE®',
      'Series': 'Professional Series',
      'Mounting': 'Leg',
      'Wash Cycles': '5',
      'Sound Level': '47 dBA',
      'Voltage Rating': '120 V',
      'Amperage Rating': '15 A',
      'Overall Depth With Door Open': '50-1/4 in'
    }
  },
  {
    id: 'unilog-002',
    partDesc: '3/8 CPLG BRS 150#',
    mfgPartNum: 'CPLG-38-BRS',
    e1Brand: 'ANVIL',
    unilogBrand: 'Anvil International',
    partManuf: 'Anvil International LLC',
    expectedClasspath: 'Plumbing > Pipe, Tube & Hose Fittings > Couplings',
    expectedInvoiceDesc: 'COUPLING 3/8IN BRASS 150LB THREADED',
    expectedMobileDesc: 'Anvil International LLC Anvil, Coupling, 3/8 in Nominal, 150 lb, Brass',
    expectedShortDesc: 'Anvil® 3/8 in 150 lb Threaded Brass Coupling',
    expectedLongDesc: 'Anvil® Threaded Coupling, Pipe Size: 3/8 in, Class 150 Pressure Rating, Material Construction: Brass, FNPT Connection.',
    expectedAttributes: {
      'Fitting Type': 'Coupling',
      'Nominal Size': '3/8 in',
      'Pressure Class': '150 lb',
      'Material': 'Brass',
      'Connection Type': 'FNPT'
    }
  },
  {
    id: 'unilog-003',
    partDesc: 'SINK FAUCET SGL LVR CHR 1.5GPM',
    mfgPartNum: 'K-596-CP',
    e1Brand: 'KOHLER',
    unilogBrand: 'Kohler Co.',
    partManuf: 'Kohler Co.',
    expectedClasspath: 'Plumbing > Faucets > Kitchen Sink Faucets',
    expectedInvoiceDesc: 'FAUCET SINK SGL LVR CHROME 1.5GPM',
    expectedMobileDesc: 'Kohler Co. KOHLER, Kitchen Sink Faucet, Simplice Series, K-596-CP',
    expectedShortDesc: 'KOHLER® Simplice® K-596-CP Single-Handle Kitchen Sink Faucet, 1.5 gpm, Polished Chrome',
    expectedLongDesc: 'KOHLER® Simplice® Single-Handle Kitchen Sink Faucet, 1.5 gpm Flow Rate at 60 psi, Polished Chrome Finish, 1-Hole Installation.',
    expectedAttributes: {
      'Faucet Type': 'Kitchen Sink Faucet',
      'Handle Type': 'Single Handle Lever',
      'Flow Rate': '1.5 gpm',
      'Finish': 'Polished Chrome',
      'Number of Holes': '1'
    }
  }
];
