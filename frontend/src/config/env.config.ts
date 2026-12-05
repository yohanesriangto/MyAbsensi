const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error("VITE_API_BASE_URL is not configured");
}

export const ENV = {
  APP_NAME: import.meta.env.VITE_APP_NAME || "myabsensi",

  API_BASE_URL: apiBaseUrl.replace(/\/+$/, ""),

  API_TIMEOUT: 15000,

  IS_DEVELOPMENT: import.meta.env.DEV,

  IS_PRODUCTION: import.meta.env.PROD,
} as const;
