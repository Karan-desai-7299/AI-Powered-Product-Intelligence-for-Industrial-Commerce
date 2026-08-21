import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;


app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve static frontend build if present
app.use(express.static(path.join(__dirname, 'dist')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'IndusIntel AI Server',
    groqConfigured: !!GROQ_API_KEY,
    timestamp: new Date().toISOString()
  });
});

// Real Groq AI Extraction Endpoint
app.post('/api/extract', async (req, res) => {
  try {
    const { inputText, documentTitle, documentType } = req.body;

    if (!inputText) {
      return res.status(400).json({ error: 'Input text is required' });
    }

    const systemPrompt = `You are an expert Industrial Product Intelligence AI. Extract structured engineering parameters from sparse or unstructured technical product text.
Map the product to UNSPSC and ETIM 8.0 classification standards.
Calculate missing mechanical/electrical attributes using physics formulas where possible (e.g. Torque T = 9550 * P / N).

Return strictly a valid JSON object matching this structure:
{
  "name": "Product Name",
  "manufacturer": "Manufacturer Name",
  "modelNumber": "Model Number",
  "category": "Industrial Category",
  "unspscCode": "UNSPSC Code",
  "unspscName": "UNSPSC Classification Name",
  "etimClass": "ETIM Class Code e.g. EC001851",
  "etimClassName": "ETIM Class Description",
  "standards": ["IEC 60034-1", "CE", "ISO 9001"],
  "attributes": [
    {
      "key": "power_rating",
      "label": "Rated Power",
      "value": 3.0,
      "unit": "kW",
      "category": "electrical",
      "confidence": 98,
      "confidenceLevel": "high",
      "sourceSnippet": "Exact text quote from input",
      "explanation": "Why this value was extracted or derived"
    }
  ]
}`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Document Title: ${documentTitle || 'Unstructured Document'}\nDocument Type: ${documentType || 'text'}\n\nTechnical Content:\n${inputText}` }
        ],
        temperature: 0.1,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Groq API Error:', errText);
      return res.status(500).json({ error: 'Groq API extraction failed', details: errText });
    }

    const data = await response.json();
    const parsedJSON = JSON.parse(data.choices[0].message.content);

    res.json({
      success: true,
      extractedData: parsedJSON,
      modelUsed: 'llama-3.3-70b-versatile'
    });
  } catch (err) {
    console.error('Extraction Server Error:', err);
    res.status(500).json({ error: 'Internal server extraction error', message: String(err) });
  }
});

// Real Groq RAG Spec Search Endpoint
app.post('/api/rag', async (req, res) => {
  try {
    const { queryText, catalogContext } = req.body;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          {
            role: 'system',
            content: 'You are an Industrial Engineering RAG Assistant. Answer user queries about product specifications accurately using the provided catalog context. Cite specific attributes, ETIM codes, and standards.'
          },
          {
            role: 'user',
            content: `User Question: "${queryText}"\n\nCatalog Specifications Context:\n${JSON.stringify(catalogContext)}`
          }
        ],
        temperature: 0.2
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(500).json({ error: 'Groq RAG API Error', details: errText });
    }

    const data = await response.json();
    res.json({
      success: true,
      answer: data.choices[0].message.content
    });
  } catch (err) {
    res.status(500).json({ error: 'RAG server error', message: String(err) });
  }
});

// Fallback to index.html for SPA routing
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`IndusIntel AI Backend Server running on port ${PORT}`);
  console.log(`Live API Endpoints:`);
  console.log(` - GET  /api/health`);
  console.log(` - POST /api/extract (Groq LLM Intelligence Engine)`);
  console.log(` - POST /api/rag     (Groq RAG Spec Search Engine)`);
  console.log(`====================================================`);
});
