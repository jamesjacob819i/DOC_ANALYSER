const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdf = require('pdf-parse');

const router = express.Router();

// Configure multer for PDF file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`;
    cb(null, filename);
  }
});

// File filter to only allow PDF files
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  }
});

/**
 * POST /api/upload
 * Upload PDF file and extract text content
 */
router.post('/', upload.single('pdf'), async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        message: 'Please select a PDF file to upload'
      });
    }

    const filePath = req.file.path;
    const fileName = req.file.filename;
    const originalName = req.file.originalname;

    console.log(`📄 Processing PDF: ${originalName}`);

    // Extract text from PDF
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdf(dataBuffer);
    
    const extractedText = pdfData.text;
    const pageCount = pdfData.numpages;

    // Validate that text was extracted
    if (!extractedText || extractedText.trim().length < 10) {
      // Clean up uploaded file if text extraction fails
      fs.unlinkSync(filePath);
      return res.status(400).json({
        error: 'Text extraction failed',
        message: 'Unable to extract readable text from the PDF. Please ensure the PDF contains text content.'
      });
    }

    console.log(`✅ Successfully extracted ${extractedText.length} characters from ${pageCount} pages`);

    // Return upload success with extracted text
    res.json({
      success: true,
      message: 'PDF uploaded and text extracted successfully',
      data: {
        fileName: fileName,
        originalName: originalName,
        filePath: `/uploads/${fileName}`,
        fileSize: req.file.size,
        pageCount: pageCount,
        textLength: extractedText.length,
        extractedText: extractedText,
        uploadedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Upload error:', error);

    // Clean up uploaded file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: 'Upload processing failed',
      message: error.message || 'An error occurred while processing the uploaded file'
    });
  }
});

/**
 * GET /api/upload/status
 * Check upload service status
 */
router.get('/status', (req, res) => {
  const uploadsDir = path.join(__dirname, '../uploads');
  const dirExists = fs.existsSync(uploadsDir);
  
  res.json({
    status: 'OK',
    uploadsDirectory: dirExists ? 'Ready' : 'Not found',
    maxFileSize: '10MB',
    allowedTypes: ['application/pdf'],
    timestamp: new Date().toISOString()
  });
});

/**
 * DELETE /api/upload/:filename
 * Delete uploaded file
 */
router.delete('/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, '../uploads', filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: 'File not found',
        message: `File ${filename} does not exist`
      });
    }

    fs.unlinkSync(filePath);
    
    res.json({
      success: true,
      message: `File ${filename} deleted successfully`
    });

  } catch (error) {
    console.error('❌ Delete error:', error);
    res.status(500).json({
      error: 'Delete failed',
      message: error.message
    });
  }
});

module.exports = router;