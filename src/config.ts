declare const __API_URL__: string;

export interface AppConfig {
  apiUrl: string;
}

const config: AppConfig = {
  apiUrl: typeof __API_URL__ !== 'undefined' ? __API_URL__ : 'https://flask-shop-api.vercel.app',
};

export default config;
