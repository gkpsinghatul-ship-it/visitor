const DEFAULT_BASE_URL = 'https://qa.instant-transport.com';

export function getEnvironmentConfig() {
  return {
    baseUrl: process.env.BASE_URL ?? DEFAULT_BASE_URL,
   
  };
}
