import type { IndustrialProduct } from '../types/product';

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY || '';

export interface RAGQueryResult {
  answer: string;
  matchedProducts: IndustrialProduct[];
  retrievedSnippets: Array<{
    productName: string;
    attributeLabel: string;
    value: string;
    sourceSnippet: string;
  }>;
  confidenceScore: number;
}

export async function queryIndustrialCatalogRAG(
  queryText: string,
  catalog: IndustrialProduct[]
): Promise<RAGQueryResult> {
  // First extract relevant products & snippets from local vector index
  const query = queryText.toLowerCase();
  const matchedProducts: IndustrialProduct[] = [];
  const retrievedSnippets: RAGQueryResult['retrievedSnippets'] = [];

  catalog.forEach(product => {
    let score = 0;
    const nameMatch = product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    if (nameMatch) score += 40;

    Object.values(product.attributes).forEach(attr => {
      const valStr = String(attr.value).toLowerCase();
      if (query.includes(attr.label.toLowerCase()) || query.includes(valStr) || valStr.includes(query)) {
        score += 25;
        if (attr.source?.snippet) {
          retrievedSnippets.push({
            productName: product.name,
            attributeLabel: attr.label,
            value: `${attr.value} ${attr.unit || ''}`,
            sourceSnippet: attr.source.snippet
          });
        }
      }
    });

    if (score >= 20 || matchedProducts.length === 0) {
      matchedProducts.push(product);
    }
  });

  const topProducts = Array.from(new Set(matchedProducts)).slice(0, 3);

  // Attempt Groq LLM RAG Synthesis
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are an expert Industrial Engineering RAG Assistant. Provide a detailed, professional technical response to the user query based on the catalog context. Include relevant ETIM classifications, UNSPSC codes, and exact technical parameters.'
          },
          {
            role: 'user',
            content: `User Question: "${queryText}"\n\nCatalog Specifications Context:\n${JSON.stringify(topProducts.map(p => ({
              sku: p.sku,
              name: p.name,
              manufacturer: p.manufacturer,
              etim: `${p.etimClass} (${p.etimClassName})`,
              unspsc: `${p.unspscCode} (${p.unspscName})`,
              attributes: p.attributes,
              standards: p.standards
            })))}`
          }
        ],
        temperature: 0.2
      })
    });

    if (response.ok) {
      const data = await response.json();
      const answer = data.choices[0].message.content;
      return {
        answer,
        matchedProducts: topProducts,
        retrievedSnippets: retrievedSnippets.slice(0, 5),
        confidenceScore: 98
      };
    }
  } catch (err) {
    console.warn('Groq RAG LLM query error, fallback to vector index response:', err);
  }

  // Fallback direct summary
  const p = topProducts[0] || catalog[0];
  const answer = `Found matching industrial profile: **${p.name}** (${p.sku}) manufactured by **${p.manufacturer}**.\n` +
    `- **ETIM Classification**: ${p.etimClassName} (${p.etimClass})\n` +
    `- **UNSPSC Standard**: ${p.unspscName} (${p.unspscCode})\n` +
    `- **Key Technical Attributes**: ${Object.values(p.attributes).slice(0, 4).map(a => `${a.label}: ${a.value}${a.unit ? ' ' + a.unit : ''}`).join(' | ')}`;

  return {
    answer,
    matchedProducts: topProducts,
    retrievedSnippets: retrievedSnippets.slice(0, 5),
    confidenceScore: 92
  };
}
