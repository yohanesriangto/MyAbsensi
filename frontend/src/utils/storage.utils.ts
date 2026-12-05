const STORAGE_KEYS = {
  ACCESS_TOKEN: "worktrack_access_token",
} as const;

export const tokenStorage = {
  getToken(): string | null {
    return sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  setToken(token: string): void {
    sessionStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  },

  removeToken(): void {
    sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  hasToken(): boolean {
    return Boolean(this.getToken());
  },

  clear(): void {
    this.removeToken();
  },
};
