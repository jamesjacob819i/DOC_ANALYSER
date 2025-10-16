# 🔧 Backend - AI Legal Document Analyser

Node.js/Express backend server for the AI Legal Document Analyser application.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Google Gemini API key

### Installation
```bash
cd backend
npm install
```

### Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your configuration
```

**Required Environment Variables:**
```bash
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
```

### Start Development Server
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Health Check
- **GET** `/api/health` - Server status check

### File Upload
- **POST** `/api/upload` - Upload PDF file
  - Body: FormData with 'pdf' field
  - Returns: File info + extracted text
- **GET** `/api/upload/status` - Upload service status
- **DELETE** `/api/upload/:filename` - Delete uploaded file

### AI Analysis
- **POST** `/api/analyze` - Analyze document with Gemini AI
  - Body: `{ extractedText: string, fileName: string }`
  - Returns: AI analysis results
- **GET** `/api/analyze/status` - AI service status
- **POST** `/api/analyze/test` - Test Gemini connection

## 🔧 Configuration

### File Upload Settings
- **Max File Size**: 10MB
- **Allowed Types**: PDF only
- **Storage**: Local filesystem (`./uploads/`)

### AI Analysis Features
- Document summarization
- Entity extraction (parties, dates)
- Clause detection (termination, confidentiality, liability, payment)
- Risk assessment
- Verification status

## 🛡️ Security

- CORS protection
- File type validation
- File size limits
- Error handling middleware
- Input sanitization

## 📁 Project Structure

```
backend/
├── routes/
│   ├── upload.js       # File upload endpoints
│   └── analyze.js      # AI analysis endpoints
├── uploads/            # PDF file storage
├── server.js           # Main Express server
├── .env.example        # Environment template
├── .env                # Environment variables (create this)
├── .gitignore          # Git ignore rules
└── package.json        # Dependencies and scripts
```

## 🔍 Error Handling

The backend includes comprehensive error handling:

- **Upload errors**: Invalid file type, size limits, processing failures
- **AI errors**: API key issues, quota limits, network problems
- **Server errors**: Proper HTTP status codes and error messages

## 🧪 Testing

### Manual Testing
```bash
# Health check
curl http://localhost:5000/api/health

# Upload status
curl http://localhost:5000/api/upload/status

# AI service status
curl http://localhost:5000/api/analyze/status
```

### Test File Upload
```bash
curl -X POST \
  -F "pdf=@sample.pdf" \
  http://localhost:5000/api/upload
```

## 🚀 Production Deployment

### Environment Setup
```bash
NODE_ENV=production
GEMINI_API_KEY=your_production_key
FRONTEND_URL=https://your-frontend-domain.com
PORT=5000
```

### Start Production Server
```bash
npm start
```

### Process Management
Consider using PM2 for production:
```bash
npm install -g pm2
pm2 start server.js --name "ai-legal-backend"
```

## 🔧 Dependencies

### Production Dependencies
- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **multer**: File upload handling
- **pdf-parse**: PDF text extraction
- **@google/generative-ai**: Google Gemini AI SDK
- **dotenv**: Environment variable management

### Development Dependencies
- **nodemon**: Development server with auto-reload

## 📝 Logging

The server logs important events:
- File uploads and processing
- AI analysis requests and results
- Error conditions
- Server startup and configuration

## 🚨 Troubleshooting

### Common Issues

**Server won't start:**
- Check if port 5000 is available
- Verify all environment variables are set
- Check Node.js version compatibility

**Gemini API errors:**
- Verify API key is correct and active
- Check API quota and billing
- Ensure internet connectivity

**File upload issues:**
- Check uploads directory permissions
- Verify file size and type restrictions
- Check disk space availability

### Debug Mode
Set `NODE_ENV=development` for detailed error messages and stack traces.

## 📊 Monitoring

For production monitoring, consider:
- Health check endpoint for uptime monitoring
- Log aggregation (ELK stack, Splunk)
- Performance monitoring (New Relic, DataDog)
- Error tracking (Sentry)

---

**Need help?** Check the main README or open an issue on GitHub.