import dotenv from 'dotenv';

dotenv.config({ path: 'automation-scripts/api-tests/.env' });

const baseUrl = process.env.TMDB_API_URL || 'https://api.themoviedb.org/3';
const apiToken = process.env.TMDB_API_TOKEN;
const apiKey = process.env.TMDB_API_KEY;

if (!apiKey && !apiToken) {
  throw new Error('Authorization missing. TMDB_API_KEY or TMDB_API_TOKEN must be set');
}

export const env = {
  baseUrl,
  apiToken: apiToken as string | undefined,
  apiKey: apiKey as string | undefined,
};
