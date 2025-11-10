// API Base Configuration
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000';

// API Endpoints
export const API_ENDPOINTS = {
  EXPENSES: '/expenses',
  CATEGORIES: '/categories',
  SUB_CATEGORIES: '/subCategories',
  UPLOAD: '/upload',
  REPORTS: '/reports'
} as const;

// HTTP Methods
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH'
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
} as const;

// Request Timeouts (in milliseconds)
export const REQUEST_TIMEOUT = 10000;

// Default Page Size
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;
