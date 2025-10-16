const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

// Initialize Google Gemini AI
let genAI;
let model;

try {
  if (process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-pro" });
    console.log('✅ Google Gemini AI initialized successfully');
  } else {
    console.warn('⚠️ GEMINI_API_KEY not found in environment variables');
  }
} catch (error) {
  console.error('❌ Failed to initialize Google Gemini AI:', error.message);
}

/**
 * POST /api/analyze
 * Analyze PDF text content using Google Gemini AI
 */
router.post('/', async (req, res) => {
  try {
    const { extractedText, fileName } = req.body;

    // Validate input
    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'No text content provided for analysis'
      });
    }

    // Check if Gemini AI is available
    if (!model) {
      return res.status(503).json({
        error: 'AI service unavailable',
        message: 'Google Gemini AI is not properly configured. Please check the GEMINI_API_KEY environment variable.'
      });
    }

    console.log(`🤖 Analyzing document: ${fileName || 'Unknown'}`);
    console.log(`📝 Text length: ${extractedText.length} characters`);

    // Create comprehensive prompt for legal document analysis
    const prompt = `
You are an expert legal document analyst. Analyze the following legal document text and provide a comprehensive JSON response with the following structure:

{
  "summary": "A concise 2-3 sentence summary of the document's main purpose and content",
  "documentType": "Type of legal document (e.g., Contract, Agreement, NDA, etc.)",
  "parties": [
    {
      "name": "Party name",
      "role": "Role in the document (e.g., Client, Vendor, Employer, etc.)",
      "type": "Individual or Entity"
    }
  ],
  "keyDates": [
    {
      "date": "YYYY-MM-DD or original format",
      "description": "What this date represents"
    }
  ],
  "keyClauses": {
    "termination": "Details about termination clauses or 'Not specified' if none found",
    "confidentiality": "Details about confidentiality/NDA clauses or 'Not specified' if none found", 
    "liability": "Details about liability and limitation clauses or 'Not specified' if none found",
    "payment": "Details about payment terms or 'Not specified' if none found",
    "obligations": "Key obligations of each party or 'Not specified' if none found"
  },
  "riskFactors": [
    "List of potential legal risks or concerns identified in the document"
  ],
  "obligations": [
    {
      "party": "Which party has this obligation",
      "obligation": "Description of the obligation",
      "deadline": "When it must be fulfilled or 'Not specified'"
    }
  ],
  "verification": {
    "status": "verified" or "not-verified",
    "confidence": 0.0-1.0,
    "reasons": [
      "List of reasons supporting the verification status"
    ],
    "redFlags": [
      "List of any suspicious elements or inconsistencies found"
    ]
  },
  "metadata": {
    "language": "Document language",
    "jurisdiction": "Legal jurisdiction if mentioned or 'Not specified'",
    "complexity": "Low, Medium, or High",
    "completeness": "Assessment of document completeness"
  }
}

Please analyze this document text and respond ONLY with valid JSON:

${extractedText}
`;

    // Call Google Gemini API
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const analysisText = response.text();

    console.log('🤖 Raw Gemini response received');

    // Parse JSON response
    let analysis;
    try {
      // Clean the response text to extract JSON
      const jsonStart = analysisText.indexOf('{');
      const jsonEnd = analysisText.lastIndexOf('}') + 1;
      
      if (jsonStart === -1 || jsonEnd === 0) {
        throw new Error('No valid JSON found in response');
      }
      
      const jsonText = analysisText.substring(jsonStart, jsonEnd);
      analysis = JSON.parse(jsonText);
      
    } catch (parseError) {
      console.error('❌ JSON parsing error:', parseError);
      
      // Fallback response if JSON parsing fails
      analysis = {
        summary: "Document analysis completed, but detailed parsing encountered issues.",
        documentType: "Legal Document",
        parties: [],
        keyDates: [],
        keyClauses: {
          termination: "Analysis incomplete",
          confidentiality: "Analysis incomplete",
          liability: "Analysis incomplete",
          payment: "Analysis incomplete",
          obligations: "Analysis incomplete"
        },
        riskFactors: ["Unable to complete detailed risk analysis"],
        obligations: [],
        verification: {
          status: "not-verified",
          confidence: 0.3,
          reasons: ["Analysis incomplete due to processing error"],
          redFlags: ["Document analysis incomplete"]
        },
        metadata: {
          language: "Unknown",
          jurisdiction: "Not specified",
          complexity: "Unknown",
          completeness: "Incomplete analysis"
        }
      };
    }

    // Validate verification status
    if (!['verified', 'not-verified'].includes(analysis.verification?.status)) {
      analysis.verification.status = 'not-verified';
    }

    console.log(`✅ Analysis completed for ${fileName || 'document'}`);
    console.log(`📊 Verification status: ${analysis.verification?.status}`);
    console.log(`🎯 Confidence: ${analysis.verification?.confidence || 'Unknown'}`);

    // Return successful analysis
    res.json({
      success: true,
      message: 'Document analysis completed successfully',
      data: {
        fileName: fileName,
        analysis: analysis,
        analyzedAt: new Date().toISOString(),
        textLength: extractedText.length
      }
    });

  } catch (error) {
    console.error('❌ Analysis error:', error);

    // Handle specific API errors
    if (error.message?.includes('API key')) {
      return res.status(401).json({
        error: 'API Authentication failed',
        message: 'Invalid or missing Google Gemini API key'
      });
    }

    if (error.message?.includes('quota') || error.message?.includes('limit')) {
      return res.status(429).json({
        error: 'API Quota exceeded',
        message: 'Google Gemini API quota limit reached. Please try again later.'
      });
    }

    res.status(500).json({
      error: 'Analysis failed',
      message: error.message || 'An error occurred while analyzing the document'
    });
  }
});

/**
 * GET /api/analyze/status
 * Check Gemini AI service status
 */
router.get('/status', (req, res) => {
  const hasApiKey = !!process.env.GEMINI_API_KEY;
  const isModelReady = !!model;

  res.json({
    status: isModelReady ? 'Ready' : 'Not configured',
    hasApiKey: hasApiKey,
    modelName: 'gemini-pro',
    features: [
      'Document summarization',
      'Entity extraction',
      'Clause detection',
      'Risk analysis',
      'Verification status'
    ],
    timestamp: new Date().toISOString()
  });
});

/**
 * POST /api/analyze/test
 * Test Gemini AI with a simple prompt
 */
router.post('/test', async (req, res) => {
  try {
    if (!model) {
      return res.status(503).json({
        error: 'AI service unavailable',
        message: 'Google Gemini AI is not configured'
      });
    }

    const testPrompt = "Respond with a simple JSON object: {\"status\": \"working\", \"message\": \"Gemini AI is operational\"}";
    
    const result = await model.generateContent(testPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      message: 'Gemini AI test completed',
      response: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Gemini test error:', error);
    res.status(500).json({
      error: 'Test failed',
      message: error.message
    });
  }
});

module.exports = router;