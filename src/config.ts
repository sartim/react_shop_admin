declare const __API_URL__: string;

export interface AppConfig {
  apiUrl: string;
}

const config: AppConfig = {
  apiUrl: typeof __API_URL__ !== 'undefined' ? __API_URL__ : 'http://127.0.0.1:8000',
};

export default config;
