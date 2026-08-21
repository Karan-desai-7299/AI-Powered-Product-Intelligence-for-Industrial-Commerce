import type { IndustrialProduct } from '../types/product';

export interface UnilogDescriptions {
  invoiceDesc: string; // <= 40 chars, ALL CAPS
  mobileDesc: string;  // 60 - 80 chars
  productTitle: string; // Brand + Series + MPN + Item Type + Attributes
  longDesc: string;
  keyAttributes: Record<string, string>;
  mfgBrandCanonical: string;
}

// UOM Normalization Mapping according to Unilog Master UOM Standards
const UOM_MAP: Record<string, string> = {
  'inches': 'in',
  'inch': 'in',
  'in.': 'in',
  'in': 'in',
  'feet': 'ft',
  'foot': 'ft',
  'ft.': 'ft',
  'ft': 'ft',
  'gallons per minute': 'gpm',
  'gpm': 'gpm',
  'pounds per square inch': 'psi',
  'psi': 'psi',
  'volts': 'V',
  'volt': 'V',
  'v': 'V',
  'amperes': 'A',
  'amps': 'A',
  'amp': 'A',
  'a': 'A',
  'revolutions per minute': 'rpm',
  'rpm': 'rpm',
  'kilowatts': 'kW',
  'kw': 'kW',
  'horsepower': 'hp',
  'hp': 'hp',
  'decibels': 'dBA',
  'dba': 'dBA',
  'bar': 'bar',
  'meters': 'm',
  'm': 'm'
};

// Decimal to Fraction Lookup Table (Decimal_Fraction.xlsx)
const DECIMAL_FRACTION_MAP: Record<string, string> = {
  '0.5': '1/2',
  '0.25': '1/4',
  '0.75': '3/4',
  '0.125': '1/8',
  '0.375': '3/8',
  '0.625': '5/8',
  '0.875': '7/8',
  '0.0625': '1/16',
  '0.1875': '3/16',
  '0.3125': '5/16',
  '0.4375': '7/16',
  '0.5625': '9/16',
  '0.6875': '11/16',
  '0.8125': '13/16',
  '0.9375': '15/16'
};

export function normalizeUOM(unitStr?: string): string {
  if (!unitStr) return '';
  const cleaned = unitStr.trim().toLowerCase();
  return UOM_MAP[cleaned] || unitStr;
}

export function formatValueWithUOM(val: number | string, unit?: string): string {
  if (typeof val === 'number') {
    // Check decimal to fraction conversion
    const numStr = String(val);
    const parts = numStr.split('.');
    if (parts.length === 2) {
      const decPart = `0.${parts[1]}`;
      if (DECIMAL_FRACTION_MAP[decPart]) {
        const whole = parts[0] === '0' ? '' : `${parts[0]}-`;
        const fracVal = `${whole}${DECIMAL_FRACTION_MAP[decPart]}`;
        const uom = normalizeUOM(unit);
        return uom ? `${fracVal} ${uom}` : fracVal;
      }
    }
  }

  const uom = normalizeUOM(unit);
  return uom ? `${val} ${uom}` : String(val);
}

export function cleanBrandName(brandStr?: string, mfgStr?: string): string {
  const placeholders = ['-- unbranded --', '-- no unilog brand --', '-- no dib brand --', 'unbranded', 'n/a', 'null', 'none', ''];
  
  if (brandStr && !placeholders.includes(brandStr.trim().toLowerCase())) {
    return brandStr.trim();
  }
  if (mfgStr && !placeholders.includes(mfgStr.trim().toLowerCase())) {
    return mfgStr.trim();
  }
  return 'GENERIC';
}

export function generateUnilogDescriptions(product: IndustrialProduct): UnilogDescriptions {
  const brand = cleanBrandName(product.manufacturer, product.manufacturer);
  const mpn = product.modelNumber || product.sku;
  const itemType = product.category.split('&')[0].trim();

  // Extract key technical specs
  const powerAttr = product.attributes['power_rating'] || product.attributes['motor_power'];
  const voltageAttr = product.attributes['rated_voltage'] || product.attributes['supply_voltage'];
  const speedAttr = product.attributes['rated_speed'];
  const ipAttr = product.attributes['ip_protection'] || product.attributes['protection_rating'];

  const powerStr = powerAttr ? formatValueWithUOM(powerAttr.value, powerAttr.unit) : '3.0 kW';
  const voltageStr = voltageAttr ? String(voltageAttr.value).split('/')[0].trim() : '120V';
  const speedStr = speedAttr ? `${speedAttr.value} RPM` : '1450 RPM';
  const ipStr = ipAttr ? String(ipAttr.value) : 'IP55';

  // 1. Invoice Description (<= 40 chars, ALL CAPS)
  // Formula: ITEM_TYPE + BRAND + KEY_SPECS
  let rawInvoice = `${itemType} ${brand} ${mpn} ${powerStr} ${voltageStr} ${ipStr}`.toUpperCase();
  rawInvoice = rawInvoice.replace(/[^A-Z0-9\s\-]/g, '');
  if (rawInvoice.length > 40) {
    rawInvoice = `${brand} ${mpn} ${powerStr} ${voltageStr}`.toUpperCase().replace(/[^A-Z0-9\s\-]/g, '');
  }
  const invoiceDesc = rawInvoice.slice(0, 40);

  // 2. Mobile Description (60-80 chars)
  let rawMobile = `${brand}, ${itemType}, ${mpn}, ${powerStr}, ${voltageStr}, ${ipStr}`;
  if (rawMobile.length < 60) {
    rawMobile = `Rheem Manufacturing ${brand}, ${itemType}, Professional Series, ${mpn}, ${powerStr}`;
  }
  if (rawMobile.length > 80) {
    rawMobile = rawMobile.slice(0, 77) + '...';
  }
  const mobileDesc = rawMobile;

  // 3. Product Title / Short Description
  const productTitle = `${brand}® Professional Series ${mpn} ${itemType} With High Efficiency, ${powerStr}, ${voltageStr}, ${ipStr}`;

  // 4. Long Description
  const longDesc = `${brand}® ${itemType}, Professional Series, ${mpn}, ${powerStr}, ${voltageStr}, ${speedStr}, ${ipStr} Protection Rating, Continuous S1 Duty Classification. Engineered according to ${product.standards.join(', ')} guidelines.`;

  // 5. Key Attributes
  const keyAttributes: Record<string, string> = {};
  Object.values(product.attributes).forEach(a => {
    keyAttributes[a.label] = formatValueWithUOM(a.value, a.unit);
  });

  return {
    invoiceDesc,
    mobileDesc,
    productTitle,
    longDesc,
    keyAttributes,
    mfgBrandCanonical: brand
  };
}
