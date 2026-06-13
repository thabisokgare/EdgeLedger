// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Routes
export const ROUTES = {
  HOME: '/',
  LANDING: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
  TRADES: '/trades',
  TRADE_DETAIL: (id: string) => `/trades/${id}`,
  ADD_TRADE: '/add-trade',
  EDIT_TRADE: (id: string) => `/trades/edit/${id}`,
  ANALYTICS: '/analytics',
  SETTINGS: '/settings',
  PRICING: '/pricing',
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  GET_PROFILE: '/auth/profile',

  // Trades
  GET_TRADES: '/trades',
  GET_TRADE: (id: string) => `/trades/${id}`,
  CREATE_TRADE: '/trades',
  UPDATE_TRADE: (id: string) => `/trades/${id}`,
  DELETE_TRADE: (id: string) => `/trades/${id}`,

  // Analytics
  GET_STATS: '/analytics/stats',
  GET_EQUITY_CURVE: '/analytics/equity',
  GET_WIN_RATE: '/analytics/win-rate',
  GET_PNL_CHART: '/analytics/pnl',

  // Settings
  UPDATE_PROFILE: '/users/profile',
  CHANGE_PASSWORD: '/users/password',
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'edgeLedger_auth_token',
  USER: 'edgeLedger_user',
  REFRESH_TOKEN: 'edgeLedger_refresh_token',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [5, 10, 20, 50],
};

// Trade Statuses
export const TRADE_STATUS = {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  PENDING: 'PENDING',
} as const;

// Trade Directions
export const TRADE_DIRECTION = {
  BUY: 'BUY',
  SELL: 'SELL',
} as const;

// Messages
export const MESSAGES = {
  ERROR_GENERIC: 'An error occurred. Please try again.',
  ERROR_NETWORK: 'Network error. Please check your connection.',
  SUCCESS_TRADE_CREATED: 'Trade created successfully',
  SUCCESS_TRADE_UPDATED: 'Trade updated successfully',
  SUCCESS_TRADE_DELETED: 'Trade deleted successfully',
  SUCCESS_LOGIN: 'Logged in successfully',
  CONFIRM_DELETE: 'Are you sure? This action cannot be undone.',
};
