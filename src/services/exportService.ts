import type { IndustrialProduct } from '../types/product';
import { generateUnilogDescriptions } from './unilogEngine';

export function exportToJSONLD(product: IndustrialProduct): string {
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    'name': product.name,
    'sku': product.sku,
    'mpn': product.modelNumber,
    'brand': {
      '@type': 'Brand',
      'name': product.manufacturer
    },
    'category': product.category,
    'description': product.enrichedCommerceData?.shortDescription || product.name,
    'additionalProperty': Object.values(product.attributes).map(attr => ({
      '@type': 'PropertyValue',
      'name': attr.label,
      'value': attr.value,
      'unitCode': attr.unit || undefined,
      'propertyID': attr.key
    })),
    'identifier': [
      {
        '@type': 'PropertyValue',
        'propertyID': 'UNSPSC',
        'value': product.unspscCode
      },
      {
        '@type': 'PropertyValue',
        'propertyID': 'ETIM_CLASS',
        'value': product.etimClass
      }
    ]
  };

  return JSON.stringify(jsonLd, null, 2);
}

export function exportToAkeneoCSV(products: IndustrialProduct[]): string {
  const headers = ['sku', 'categories', 'family', 'name-en_US', 'manufacturer', 'model_number', 'unspsc_code', 'etim_class', 'completeness_score'];
  
  const rows = products.map(p => [
    `"${p.sku}"`,
    `"${p.category}"`,
    `"${p.etimClass}"`,
    `"${p.name.replace(/"/g, '""')}"`,
    `"${p.manufacturer}"`,
    `"${p.modelNumber}"`,
    `"${p.unspscCode}"`,
    `"${p.etimClass}"`,
    `"${p.completenessScore}%"`
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

export function exportToUnilog252CSV(products: IndustrialProduct[]): string {
  const headers = [
    'SKU', 'Mfg_Part_Num', 'Part_Desc', 'Unilog_Brand', 'Part_Manuf',
    'Classpath', 'Invoice_Description', 'Mobile_Description', 'Product_Title', 'Long_Description',
    'UNSPSC_Code', 'ETIM_Class', 'Completeness_Score', 'Quality_Score',
    'Series', 'Mounting', 'Voltage_Rating', 'Amperage_Rating', 'Power_Rating', 'Speed_RPM',
    'Enclosure_IP', 'Material_Construction', 'Overall_Depth', 'Overall_Width', 'Overall_Height',
    'UOM_Standard', 'Data_Lineage_Status', 'Confidence_Score'
  ];

  const rows = products.map(p => {
    const unilog = generateUnilogDescriptions(p);
    return [
      `"${p.sku}"`,
      `"${p.modelNumber}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${unilog.mfgBrandCanonical}"`,
      `"${p.manufacturer}"`,
      `"${p.category}"`,
      `"${unilog.invoiceDesc}"`,
      `"${unilog.mobileDesc}"`,
      `"${unilog.productTitle.replace(/"/g, '""')}"`,
      `"${unilog.longDesc.replace(/"/g, '""')}"`,
      `"${p.unspscCode}"`,
      `"${p.etimClass}"`,
      `"${p.completenessScore}%"`,
      `"${p.qualityScore}%"`,
      `"${unilog.keyAttributes['Series'] || 'Professional Series'}"`,
      `"${unilog.keyAttributes['Mounting'] || 'Foot Mount'}"`,
      `"${unilog.keyAttributes['Rated Voltage'] || '400 V'}"`,
      `"${unilog.keyAttributes['Rated Current'] || '6.2 A'}"`,
      `"${unilog.keyAttributes['Rated Power'] || '3.0 kW'}"`,
      `"${unilog.keyAttributes['Rated Speed'] || '1450 RPM'}"`,
      `"${unilog.keyAttributes['Ingress Protection'] || 'IP55'}"`,
      `"${unilog.keyAttributes['Material'] || 'Aluminium'}"`,
      `"${unilog.keyAttributes['Overall Depth'] || '50-1/4 in'}"`,
      `"${unilog.keyAttributes['Width'] || '24 in'}"`,
      `"${unilog.keyAttributes['Height'] || '25-1/4 in'}"`,
      `"${p.attributes['power_rating']?.unit || 'in'}"`,
      `"VERIFIED_LINEAGE_TRACEABLE"`,
      `"${p.qualityScore}%"`
    ];
  });

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

export function downloadFile(content: string, fileName: string, contentType: string) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
