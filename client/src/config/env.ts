export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  useLiveApi: import.meta.env.VITE_USE_LIVE_API === 'true',
} as const;

