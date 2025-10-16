# 🤖 AI Legal Document Analyser

A full-stack web application that uses Google Gemini AI to analyze legal documents (PDFs), providing comprehensive insights including summaries, entity extraction, clause detection, and verification status.

![AI Legal Document Analyser](https://img.shields.io/badge/Status-Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)

## 🎯 Core Features

### 🔍 **Document Analysis**
- **PDF Upload & Processing**: Drag-and-drop PDF upload with text extraction
- **AI-Powered Analysis**: Leverages Google Gemini AI for comprehensive document analysis
- **PDF Preview**: In-browser PDF preview with navigation controls
- **Real-time Processing**: Live progress indicators for upload and analysis

### 📊 **AI Insights**
- **Document Summarization**: Concise summaries of legal document content
- **Entity Recognition**: Automatic extraction of parties, dates, and key information
- **Clause Detection**: Identification of termination, confidentiality, liability, and payment clauses
- **Verification Status**: AI-powered authenticity and completeness assessment
- **Risk Analysis**: Identification of potential legal risks and red flags

### 🎨 **Modern UI**
- **Responsive Design**: Mobile-first design that works on all devices
- **Custom Color Scheme**: Purple (#A020F0), Pink (#D473D4), Black (#000000), Light Yellow (#FFF59D)
- **Interactive Dashboard**: Clean card-based layout for results display
- **Multi-language Support**: English, Spanish, and French with automatic detection
- **Accessibility**: WCAG-compliant design with proper contrast and navigation

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with React 18
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom color scheme
- **UI Components**: shadcn/ui
- **PDF Handling**: react-pdf
- **File Upload**: react-dropzone
- **Icons**: Lucide React
- **Internationalization**: Multi-language support with context-based translations

### Backend
- **Runtime**: Node.js with Express.js
- **File Processing**: Multer for uploads, pdf-parse for text extraction
- **AI Integration**: Google Generative AI (Gemini)
- **Error Handling**: Comprehensive error middleware
- **CORS**: Configured for frontend-backend communication

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### 1. Clone the Repository
```bash
git clone https://github.com/jamesjacob819i/DOC_ANALYSER.git
cd DOC_ANALYSER
```

### 2. Setup Backend
```bash
cd backend
npm install
```

**Configure Environment Variables:**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env file with your settings
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_actual_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
```

**Start the Backend Server:**
```bash
npm run dev
```
The backend will run on `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../frontend
npm install
```

**Start the Development Server:**
```bash
npm run dev
```
The frontend will run on `http://localhost:3000`

### 4. Access the Application
Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
ai-legal-document-analyzer/
├── backend/                 # Node.js/Express backend
│   ├── routes/             
│   │   ├── upload.js       # PDF upload & text extraction
│   │   └── analyze.js      # AI analysis endpoints
│   ├── uploads/            # Uploaded PDF storage
│   ├── server.js           # Express server setup
│   ├── .env.example        # Environment template
│   └── package.json
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js app directory
│   │   │   ├── page.tsx   # Main application page
│   │   │   ├── layout.tsx # Root layout with providers
│   │   │   └── globals.css # Global styles & custom colors
│   │   └── components/    # React components
│   │       ├── UploadComponent.tsx     # File upload with drag-drop
│   │       ├── PDFPreview.tsx          # PDF viewer component
│   │       ├── AnalysisResults.tsx     # AI results dashboard
│   │       ├── ErrorBoundary.tsx       # Error handling
│   │       └── ToastProvider.tsx       # Notification system
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Backend API (`http://localhost:5000/api`)

#### Upload Endpoints
- `POST /upload` - Upload PDF and extract text
- `GET /upload/status` - Check upload service status
- `DELETE /upload/:filename` - Delete uploaded file

#### Analysis Endpoints
- `POST /analyze` - Analyze document with Gemini AI
- `GET /analyze/status` - Check AI service status
- `POST /analyze/test` - Test Gemini AI connection

#### Health Check
- `GET /health` - Server health check

## 🎨 Color Scheme

The application uses a carefully designed color palette:

- **Primary Purple**: `#A020F0` - Buttons, highlights, and primary actions
- **Secondary Pink**: `#D473D4` - Borders, secondary UI elements
- **Background**: `#FFF59D` - Light yellow background for content areas
- **Text/Accents**: `#000000` - Black for text and header backgrounds

## 🔒 Security Features

- **File Type Validation**: Only PDF files are accepted
- **File Size Limits**: 10MB maximum file size
- **CORS Protection**: Configured for specific frontend URL
- **Error Boundary**: Catches and handles React errors gracefully
- **Input Sanitization**: Server-side validation of all inputs

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Frontend**: Error boundaries, toast notifications, loading states
- **Backend**: Structured error responses, file cleanup on failure
- **API**: Detailed error messages with appropriate HTTP status codes
- **User Experience**: Clear error messages and recovery options

## 🧪 Testing the Application

### 1. **Upload Test**
- Visit `http://localhost:3000`
- Upload a legal PDF document (contract, NDA, agreement, etc.)
- Verify successful upload and text extraction

### 2. **Analysis Test**
- Click "Analyze Document" after successful upload
- Wait for AI processing (may take 30-60 seconds)
- Review the analysis results in the dashboard

### 3. **Error Scenarios**
- Try uploading non-PDF files (should show error)
- Try uploading files > 10MB (should show error)
- Stop backend server and try analysis (should show connection error)

## 🔧 Configuration Options

### Backend Configuration (`.env`)
```bash
# Server settings
PORT=5000                           # Backend server port
NODE_ENV=development               # Environment mode

# AI Configuration
GEMINI_API_KEY=your_key_here       # Google Gemini API key (required)

# Security
FRONTEND_URL=http://localhost:3000  # Allowed frontend origin

# File handling
MAX_FILE_SIZE=10485760             # 10MB in bytes
```

### Frontend Configuration
- Custom TailwindCSS theme in `globals.css`
- Component styling with custom color classes
- Responsive breakpoints configured

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Use `npm start` for production
3. Configure reverse proxy (nginx/Apache)
4. Set up SSL certificates

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred platform
3. Update backend CORS settings for production URL

### Environment Variables for Production
```bash
# Backend (.env)
NODE_ENV=production
GEMINI_API_KEY=your_production_key
FRONTEND_URL=https://your-frontend-domain.com
PORT=5000

# Update frontend API URLs for production backend
```

## 🌍 Language Support

The application supports multiple languages with automatic browser detection:

### Supported Languages
- **English** 🇺🇸 (Default)
- **Spanish** 🇪🇸 (Español)
- **French** 🇫🇷 (Français)

### Features
- **Automatic Detection**: Detects browser language on first visit
- **Language Persistence**: Remembers your language preference
- **Complete Translation**: All UI elements are translated
- **Easy Switching**: Language selector in the header for quick changes

### Adding New Languages
To add support for additional languages:

1. **Add translations** in `frontend/src/lib/translations.ts`:
```typescript
de: {
  appTitle: "KI-Rechtsdokument-Analysator",
  // ... other translations
}
```

2. **Update language list** in the same file:
```typescript
{ code: 'de' as Language, name: 'Deutsch', flag: '🇩🇪' }
```

3. **Translation files are automatically picked up** by the language provider

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📋 TODO / Future Enhancements

- [ ] User authentication and document history
- [ ] Support for additional file formats (DOCX, TXT)
- [ ] Document comparison features
- [ ] Export analysis results to PDF/Word
- [ ] Cloud storage integration (AWS S3, Google Drive)
- [ ] Advanced search and filtering
- [ ] Team collaboration features
- [ ] API rate limiting and caching

## 🐛 Troubleshooting

### Common Issues

**Backend not starting:**
- Check if port 5000 is available
- Verify Node.js version (18+ required)
- Check `.env` file exists and has valid values

**Frontend build errors:**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript configuration
- Verify all dependencies are installed

**AI Analysis failing:**
- Verify Gemini API key is valid and has quota
- Check internet connection
- Review backend console for error details

**PDF upload/preview issues:**
- Ensure PDF files contain readable text (not just images)
- Check file size is under 10MB
- Verify PDF is not corrupted or password-protected

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for powerful document analysis
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Next.js](https://nextjs.org/) for the amazing React framework
- [TailwindCSS](https://tailwindcss.com/) for utility-first styling

---

**Built with ❤️ for legal professionals and document analysis enthusiasts**