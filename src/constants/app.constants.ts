// Application Configuration
export const APP_NAME = 'Expense Tracker';
export const APP_VERSION = '1.0.0';

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  API: 'YYYY-MM-DD',
  DATETIME: 'DD/MM/YYYY HH:mm:ss'
} as const;

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB in bytes
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf']
} as const;

// Validation Rules
export const VALIDATION = {
  AMOUNT: {
    MIN: 0.01,
    MAX: 999999.99
  },
  DESCRIPTION: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 255
  },
  LOCATION: {
    MAX_LENGTH: 100
  }
} as const;

// UI Constants
export const UI = {
  DEBOUNCE_DELAY: 300,
  TOAST_DURATION: 3000,
  LOADING_DELAY: 200
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'expense_tracker_preferences',
  FILTERS: 'expense_tracker_filters',
  THEME: 'expense_tracker_theme'
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  LIST: '/list',
  ADD: '/add',
  EDIT: '/edit/:id',
  REPORTS: '/reports'
} as const;
