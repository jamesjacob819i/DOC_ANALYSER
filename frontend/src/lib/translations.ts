// Language translations for the AI Legal Document Analyser
export const translations = {
  en: {
    // Header
    appTitle: "AI Legal Document Analyser",
    poweredBy: "Powered by Google Gemini",
    
    // Main page
    welcomeTitle: "Analyze Legal Documents with AI",
    welcomeDescription: "Upload PDF legal documents to get AI-powered analysis including summaries, entity extraction, clause detection, and verification status.",
    
    // Upload section
    uploadTitle: "Upload Legal Document",
    uploadDescription: "Select a PDF file to begin analysis",
    uploadInstructions: "Drag & drop a PDF file here, or click to browse",
    uploadSupports: "Supports PDF files up to 10MB",
    pdfOnly: "PDF documents only",
    
    // Upload requirements
    uploadRequirementsTitle: "Upload Requirements:",
    fileFormat: "File format: PDF only",
    maxSize: "Maximum size: 10MB",
    readableText: "Document must contain readable text (not just images)",
    legalDocs: "Legal documents work best (contracts, agreements, NDAs, etc.)",
    
    // Upload states
    uploading: "Uploading and processing...",
    uploadSuccess: "Upload successful!",
    uploadReady: "File processed and ready for analysis",
    uploadingFile: "Uploading file...",
    extractingText: "Extracting text from PDF...",
    
    // Document info
    docInfoTitle: "Document Information",
    file: "File",
    size: "Size",
    pages: "Pages",
    textLength: "Text Length",
    uploaded: "Uploaded",
    characters: "characters",
    
    // PDF Preview
    pdfPreviewTitle: "PDF Preview",
    loadingPreview: "Loading PDF preview...",
    initializingPreview: "Initializing PDF preview...",
    previewUnavailable: "Preview Unavailable",
    previewSuccess: "The document was uploaded successfully and text was extracted for analysis.",
    previous: "Previous",
    next: "Next",
    pageOf: "Page {current} of {total}",
    singlePage: "Single page document",
    
    // Analysis
    analysisTitle: "AI Analysis",
    analysisDescription: "Run AI analysis to extract insights from your document",
    analyzeButton: "Analyze Document",
    uploadDifferent: "Upload Different Document",
    analyzingTitle: "Analyzing Document...",
    analyzingDescription: "AI is processing your document. This may take a few moments...",
    
    // Analysis Results
    resultsTitle: "AI Analysis Results",
    reanalyze: "Re-analyze",
    newDocument: "New Document",
    document: "Document",
    analyzed: "Analyzed",
    type: "Type",
    complexity: "Complexity",
    
    // Verification
    verified: "Verified",
    notVerified: "Not Verified",
    verificationStatus: "Verification Status",
    confidence: "Confidence",
    reasons: "Reasons:",
    redFlags: "Red Flags:",
    
    // Document sections
    summary: "Document Summary",
    parties: "Parties Involved",
    keyDates: "Important Dates",
    keyClauses: "Key Clauses",
    riskFactors: "Risk Factors",
    obligations: "Key Obligations",
    metadata: "Document Metadata",
    
    // Clause types
    termination: "termination",
    confidentiality: "confidentiality",
    liability: "liability",
    payment: "payment",
    obligationsClause: "obligations",
    
    // Metadata fields
    language: "Language",
    jurisdiction: "Jurisdiction",
    completeness: "Completeness",
    
    // Common
    role: "Role",
    individual: "Individual",
    entity: "Entity",
    notSpecified: "Not specified",
    unknown: "Unknown",
    more: "More",
    less: "Less",
    
    // Footer
    footerText: "AI Legal Document Analyser",
    footerSubtext: "Powered by Google Gemini AI • Built with Next.js & TailwindCSS",
    
    // Error messages
    invalidFileType: "Please select a PDF file only.",
    fileTooLarge: "File size must be less than 10MB.",
    uploadFailed: "Upload failed",
    analysisFailed: "Analysis failed",
    connectionError: "Cannot connect to server. Please ensure the backend is running.",
    serverError: "Backend server is not running. Please start the server and try again.",
    
    // Success messages
    uploadSuccessMsg: "PDF uploaded successfully!",
    analysisComplete: "Analysis completed!",
    readyForNew: "Ready for new document upload",
    startingAnalysis: "Starting AI analysis...",
    analysisWait: "This may take a few moments",
    
    // Language selector
    changeLanguage: "Change Language",
    currentLanguage: "Current Language"
  },
  es: {
    // Header
    appTitle: "Analizador de Documentos Legales IA",
    poweredBy: "Potenciado por Google Gemini",
    
    // Main page
    welcomeTitle: "Analiza Documentos Legales con IA",
    welcomeDescription: "Sube documentos legales en PDF para obtener análisis impulsados por IA incluyendo resúmenes, extracción de entidades, detección de cláusulas y estado de verificación.",
    
    // Upload section
    uploadTitle: "Subir Documento Legal",
    uploadDescription: "Selecciona un archivo PDF para comenzar el análisis",
    uploadInstructions: "Arrastra y suelta un archivo PDF aquí, o haz clic para navegar",
    uploadSupports: "Soporta archivos PDF de hasta 10MB",
    pdfOnly: "Solo documentos PDF",
    
    // Upload requirements
    uploadRequirementsTitle: "Requisitos de Subida:",
    fileFormat: "Formato de archivo: Solo PDF",
    maxSize: "Tamaño máximo: 10MB",
    readableText: "El documento debe contener texto legible (no solo imágenes)",
    legalDocs: "Los documentos legales funcionan mejor (contratos, acuerdos, NDAs, etc.)",
    
    // Upload states
    uploading: "Subiendo y procesando...",
    uploadSuccess: "¡Subida exitosa!",
    uploadReady: "Archivo procesado y listo para análisis",
    uploadingFile: "Subiendo archivo...",
    extractingText: "Extrayendo texto del PDF...",
    
    // Document info
    docInfoTitle: "Información del Documento",
    file: "Archivo",
    size: "Tamaño",
    pages: "Páginas",
    textLength: "Longitud del Texto",
    uploaded: "Subido",
    characters: "caracteres",
    
    // PDF Preview
    pdfPreviewTitle: "Vista Previa PDF",
    loadingPreview: "Cargando vista previa del PDF...",
    initializingPreview: "Inicializando vista previa del PDF...",
    previewUnavailable: "Vista Previa No Disponible",
    previewSuccess: "El documento se subió exitosamente y se extrajo el texto para análisis.",
    previous: "Anterior",
    next: "Siguiente",
    pageOf: "Página {current} de {total}",
    singlePage: "Documento de una página",
    
    // Analysis
    analysisTitle: "Análisis IA",
    analysisDescription: "Ejecuta análisis IA para extraer información de tu documento",
    analyzeButton: "Analizar Documento",
    uploadDifferent: "Subir Documento Diferente",
    analyzingTitle: "Analizando Documento...",
    analyzingDescription: "La IA está procesando tu documento. Esto puede tomar unos momentos...",
    
    // Analysis Results
    resultsTitle: "Resultados del Análisis IA",
    reanalyze: "Re-analizar",
    newDocument: "Nuevo Documento",
    document: "Documento",
    analyzed: "Analizado",
    type: "Tipo",
    complexity: "Complejidad",
    
    // Verification
    verified: "Verificado",
    notVerified: "No Verificado",
    verificationStatus: "Estado de Verificación",
    confidence: "Confianza",
    reasons: "Razones:",
    redFlags: "Señales de Alerta:",
    
    // Document sections
    summary: "Resumen del Documento",
    parties: "Partes Involucradas",
    keyDates: "Fechas Importantes",
    keyClauses: "Cláusulas Clave",
    riskFactors: "Factores de Riesgo",
    obligations: "Obligaciones Clave",
    metadata: "Metadatos del Documento",
    
    // Clause types
    termination: "terminación",
    confidentiality: "confidencialidad",
    liability: "responsabilidad",
    payment: "pago",
    obligationsClause: "obligaciones",
    
    // Metadata fields
    language: "Idioma",
    jurisdiction: "Jurisdicción",
    completeness: "Completitud",
    
    // Common
    role: "Rol",
    individual: "Individual",
    entity: "Entidad",
    notSpecified: "No especificado",
    unknown: "Desconocido",
    more: "Más",
    less: "Menos",
    
    // Footer
    footerText: "Analizador de Documentos Legales IA",
    footerSubtext: "Potenciado por Google Gemini AI • Construido con Next.js & TailwindCSS",
    
    // Error messages
    invalidFileType: "Por favor selecciona solo un archivo PDF.",
    fileTooLarge: "El tamaño del archivo debe ser menor a 10MB.",
    uploadFailed: "Fallo en la subida",
    analysisFailed: "Análisis fallido",
    connectionError: "No se puede conectar al servidor. Por favor asegúrate de que el backend esté ejecutándose.",
    serverError: "El servidor backend no está ejecutándose. Por favor inicia el servidor e intenta de nuevo.",
    
    // Success messages
    uploadSuccessMsg: "¡PDF subido exitosamente!",
    analysisComplete: "¡Análisis completado!",
    readyForNew: "Listo para nueva subida de documento",
    startingAnalysis: "Iniciando análisis IA...",
    analysisWait: "Esto puede tomar unos momentos",
    
    // Language selector
    changeLanguage: "Cambiar Idioma",
    currentLanguage: "Idioma Actual"
  },
  fr: {
    // Header
    appTitle: "Analyseur de Documents Juridiques IA",
    poweredBy: "Alimenté par Google Gemini",
    
    // Main page
    welcomeTitle: "Analysez les Documents Juridiques avec l'IA",
    welcomeDescription: "Téléchargez des documents juridiques PDF pour obtenir une analyse alimentée par l'IA incluant des résumés, l'extraction d'entités, la détection de clauses et le statut de vérification.",
    
    // Upload section
    uploadTitle: "Télécharger un Document Juridique",
    uploadDescription: "Sélectionnez un fichier PDF pour commencer l'analyse",
    uploadInstructions: "Glissez-déposez un fichier PDF ici, ou cliquez pour parcourir",
    uploadSupports: "Supporte les fichiers PDF jusqu'à 10MB",
    pdfOnly: "Documents PDF uniquement",
    
    // Upload requirements
    uploadRequirementsTitle: "Exigences de Téléchargement:",
    fileFormat: "Format de fichier: PDF uniquement",
    maxSize: "Taille maximale: 10MB",
    readableText: "Le document doit contenir du texte lisible (pas seulement des images)",
    legalDocs: "Les documents juridiques fonctionnent mieux (contrats, accords, NDA, etc.)",
    
    // Upload states
    uploading: "Téléchargement et traitement...",
    uploadSuccess: "Téléchargement réussi!",
    uploadReady: "Fichier traité et prêt pour l'analyse",
    uploadingFile: "Téléchargement du fichier...",
    extractingText: "Extraction du texte du PDF...",
    
    // Document info
    docInfoTitle: "Informations du Document",
    file: "Fichier",
    size: "Taille",
    pages: "Pages",
    textLength: "Longueur du Texte",
    uploaded: "Téléchargé",
    characters: "caractères",
    
    // PDF Preview
    pdfPreviewTitle: "Aperçu PDF",
    loadingPreview: "Chargement de l'aperçu PDF...",
    initializingPreview: "Initialisation de l'aperçu PDF...",
    previewUnavailable: "Aperçu Non Disponible",
    previewSuccess: "Le document a été téléchargé avec succès et le texte a été extrait pour l'analyse.",
    previous: "Précédent",
    next: "Suivant",
    pageOf: "Page {current} sur {total}",
    singlePage: "Document d'une page",
    
    // Analysis
    analysisTitle: "Analyse IA",
    analysisDescription: "Lancez l'analyse IA pour extraire des informations de votre document",
    analyzeButton: "Analyser le Document",
    uploadDifferent: "Télécharger un Document Différent",
    analyzingTitle: "Analyse du Document...",
    analyzingDescription: "L'IA traite votre document. Cela peut prendre quelques instants...",
    
    // Analysis Results
    resultsTitle: "Résultats de l'Analyse IA",
    reanalyze: "Re-analyser",
    newDocument: "Nouveau Document",
    document: "Document",
    analyzed: "Analysé",
    type: "Type",
    complexity: "Complexité",
    
    // Verification
    verified: "Vérifié",
    notVerified: "Non Vérifié",
    verificationStatus: "Statut de Vérification",
    confidence: "Confiance",
    reasons: "Raisons:",
    redFlags: "Signaux d'Alarme:",
    
    // Document sections
    summary: "Résumé du Document",
    parties: "Parties Impliquées",
    keyDates: "Dates Importantes",
    keyClauses: "Clauses Clés",
    riskFactors: "Facteurs de Risque",
    obligations: "Obligations Clés",
    metadata: "Métadonnées du Document",
    
    // Clause types
    termination: "résiliation",
    confidentiality: "confidentialité",
    liability: "responsabilité",
    payment: "paiement",
    obligationsClause: "obligations",
    
    // Metadata fields
    language: "Langue",
    jurisdiction: "Juridiction",
    completeness: "Complétude",
    
    // Common
    role: "Rôle",
    individual: "Individu",
    entity: "Entité",
    notSpecified: "Non spécifié",
    unknown: "Inconnu",
    more: "Plus",
    less: "Moins",
    
    // Footer
    footerText: "Analyseur de Documents Juridiques IA",
    footerSubtext: "Alimenté par Google Gemini AI • Construit avec Next.js & TailwindCSS",
    
    // Error messages
    invalidFileType: "Veuillez sélectionner un fichier PDF uniquement.",
    fileTooLarge: "La taille du fichier doit être inférieure à 10MB.",
    uploadFailed: "Échec du téléchargement",
    analysisFailed: "Échec de l'analyse",
    connectionError: "Impossible de se connecter au serveur. Veuillez vous assurer que le backend fonctionne.",
    serverError: "Le serveur backend ne fonctionne pas. Veuillez démarrer le serveur et réessayer.",
    
    // Success messages
    uploadSuccessMsg: "PDF téléchargé avec succès!",
    analysisComplete: "Analyse terminée!",
    readyForNew: "Prêt pour un nouveau téléchargement de document",
    startingAnalysis: "Démarrage de l'analyse IA...",
    analysisWait: "Cela peut prendre quelques instants",
    
    // Language selector
    changeLanguage: "Changer de Langue",
    currentLanguage: "Langue Actuelle"
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;

export const languages = [
  { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
  { code: 'es' as Language, name: 'Español', flag: '🇪🇸' },
  { code: 'fr' as Language, name: 'Français', flag: '🇫🇷' }
];

export default translations;