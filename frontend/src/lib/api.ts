// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  upload: `${API_BASE_URL}/api/upload`,
  analyze: `${API_BASE_URL}/api/analyze`,
  health: `${API_BASE_URL}/api/health`,
} as const;

// Helper function to get full file URL
export const getFileUrl = (filePath: string) => {
  if (filePath.startsWith('/')) {
    return `${API_BASE_URL}${filePath}`;
  }
  return filePath;
};

export default API_ENDPOINTS;