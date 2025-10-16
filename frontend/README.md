# 🎨 Frontend - AI Legal Document Analyser

Next.js React frontend for the AI Legal Document Analyser application.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Running backend server (see backend README)

### Installation
```bash
cd frontend
npm install
```

### Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom theme
- **UI Components**: shadcn/ui
- **PDF Handling**: react-pdf
- **File Upload**: react-dropzone
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🎨 Design System

### Color Palette
- **Primary Purple**: `#A020F0` - Buttons and highlights
- **Secondary Pink**: `#D473D4` - Borders and accents
- **Light Yellow**: `#FFF59D` - Background sections
- **Black**: `#000000` - Text and headers

### Custom CSS Classes
```css
/* Background colors */
.bg-app-black { background-color: #000000; }
.bg-app-purple { background-color: #A020F0; }
.bg-app-pink { background-color: #D473D4; }
.bg-app-light-yellow { background-color: #FFF59D; }

/* Text colors */
.text-app-black { color: #000000; }
.text-app-purple { color: #A020F0; }
.text-app-pink { color: #D473D4; }
.text-app-light-yellow { color: #FFF59D; }

/* Status indicators */
.status-verified { background-color: #22c55e; color: white; }
.status-not-verified { background-color: #ef4444; color: white; }
```

## 📦 Components

### Core Components

#### `UploadComponent.tsx`
- Drag-and-drop PDF upload
- File validation (type, size)
- Progress indicators
- Error handling with toast notifications

#### `PDFPreview.tsx`
- PDF viewer with react-pdf
- Page navigation controls
- Loading states and error fallbacks
- Responsive design

#### `AnalysisResults.tsx`
- AI analysis results dashboard
- Expandable sections for detailed information
- Verification status with color coding
- Risk factors and obligations display

### Utility Components

#### `ErrorBoundary.tsx`
- Catches React errors
- Provides user-friendly error UI
- Development vs production error display

#### `ToastProvider.tsx`
- Notification system setup
- Custom styling with app colors

## 🏗️ Project Structure

```
frontend/src/
├── app/
│   ├── page.tsx        # Main application page
│   ├── layout.tsx      # Root layout with providers
│   └── globals.css     # Global styles and theme
├── components/
│   ├── ui/             # shadcn/ui components
│   ├── UploadComponent.tsx
│   ├── PDFPreview.tsx
│   ├── AnalysisResults.tsx
│   ├── ErrorBoundary.tsx
│   └── ToastProvider.tsx
└── lib/
    └── utils.ts        # Utility functions
```

## 🔧 Configuration

### TailwindCSS Configuration
Custom color theme configured in `globals.css` with CSS custom properties.

### TypeScript Configuration
Strict mode enabled with path aliases for clean imports.

### Next.js Configuration
- App Router for modern routing
- TypeScript support
- TailwindCSS integration

## 🎯 Features

### File Upload
- Drag and drop interface
- File type validation (PDF only)
- File size validation (10MB max)
- Real-time upload progress
- Error handling with user feedback

### PDF Preview
- In-browser PDF rendering
- Page navigation
- Responsive scaling
- Loading states
- Error fallbacks

### Analysis Dashboard
- Structured results display
- Verification status indicators
- Expandable content sections
- Responsive card layout
- Color-coded risk assessment

### Error Handling
- Global error boundary
- Toast notifications
- Loading states
- User-friendly error messages
- Recovery options

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Consistent component structure

### Component Guidelines
1. Use functional components with hooks
2. Implement proper TypeScript types
3. Include error boundaries where needed
4. Add loading states for async operations
5. Follow accessibility best practices

## 🎨 Styling

### TailwindCSS Usage
- Utility-first approach
- Custom color classes for brand consistency
- Responsive design patterns
- Component-specific styling

### Responsive Design
- Mobile-first approach
- Breakpoint considerations
- Flexible layouts
- Touch-friendly interfaces

## 🔍 API Integration

### Backend Communication
```typescript
// Upload file
const formData = new FormData();
formData.append('pdf', file);
const response = await fetch('http://localhost:5000/api/upload', {
  method: 'POST',
  body: formData,
});

// Analyze document
const response = await fetch('http://localhost:5000/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ extractedText, fileName }),
});
```

### Error Handling
- Network error detection
- API error parsing
- User-friendly error messages
- Retry mechanisms

## 🚀 Production Build

### Build Process
```bash
npm run build
```

### Environment Variables
No frontend environment variables required - API endpoints are hardcoded for development.

For production, update API URLs in:
- `src/app/page.tsx`
- `src/components/UploadComponent.tsx`

### Deployment Options
- **Vercel**: Automatic deployments with Git integration
- **Netlify**: Static site hosting with build automation
- **Custom**: Build and serve static files

## 🧪 Testing

### Manual Testing Checklist
- [ ] File upload with valid PDF
- [ ] File upload with invalid file type
- [ ] File upload with oversized file
- [ ] PDF preview navigation
- [ ] AI analysis workflow
- [ ] Error scenarios
- [ ] Responsive design
- [ ] Accessibility

### Testing Tools
Consider adding:
- Jest for unit testing
- React Testing Library for component testing
- Cypress for end-to-end testing
- Lighthouse for performance auditing

## 🔧 Customization

### Color Theme
Update colors in `src/app/globals.css`:
```css
:root {
  --primary: #A020F0;    /* Update primary color */
  --secondary: #D473D4;  /* Update secondary color */
  --background: #FFF59D; /* Update background color */
}
```

### Component Styling
Modify shadcn/ui components in `src/components/ui/` for custom styling.

### Layout Changes
Update `src/app/page.tsx` for layout modifications.

## 🚨 Troubleshooting

### Common Issues

**Build errors:**
- Clear `node_modules` and reinstall dependencies
- Check TypeScript types
- Verify all imports are correct

**PDF preview not working:**
- Check react-pdf worker configuration
- Verify PDF file is valid and accessible
- Check browser console for errors

**Styling issues:**
- Verify TailwindCSS configuration
- Check for conflicting styles
- Ensure custom CSS classes are defined

**API connection issues:**
- Verify backend server is running
- Check CORS configuration
- Update API URLs for your environment

## 📱 Mobile Considerations

- Touch-friendly upload area
- Responsive PDF preview
- Mobile-optimized navigation
- Thumb-friendly button sizes
- Proper viewport configuration

---

**Need help?** Check the main README or backend documentation.
