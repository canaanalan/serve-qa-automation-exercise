import { APIRequestContext } from '@playwright/test';
import { env } from './env';
import { getAuthOptions } from './auth';

export class TmdbApi {
  constructor(private request: APIRequestContext) {}

  async getMovieDetails(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}`, {
      ...getAuthOptions(authType),
    });
  }

  async searchMovies(query: string, authType?: 'token' | 'apiKey') {
    const authOptions = getAuthOptions(authType);
  
    return this.request.get(`${env.baseUrl}/search/movie`, {
      ...authOptions,
      params: {
        ...(authOptions.params || {}),
        query,
      },
    });
  }

  async getAlternativeTitles(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/alternative_titles`, {
      ...getAuthOptions(authType),
    });
  }

  async getMovieKeywords(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/keywords`, {
      ...getAuthOptions(authType),
    });
  }

  async getMovieImages(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/images`, {
      ...getAuthOptions(authType),
    });
  }

  async getMovieReleaseDates(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/release_dates`, {
      ...getAuthOptions(authType),
    });
  }

  async getMovieReviews(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/reviews`, {
      ...getAuthOptions(authType),
    });
  }

  async getMovieVideos(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/videos`, {
      ...getAuthOptions(authType),
    });
  }

  async createGuestSession(authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/authentication/guest_session/new`, {
      ...getAuthOptions(authType),
    });
  }

  async getWatchProviders(movieId: number, authType?: 'token' | 'apiKey') {
    return this.request.get(`${env.baseUrl}/movie/${movieId}/watch/providers`, {
      ...getAuthOptions(authType),
    });
  }
  
  async addMovieRating(
    movieId: number,
    value: number,
    guestSessionId: string,
    authType?: 'token' | 'apiKey'
  ) {
    const authOptions = getAuthOptions(authType);
  
    return this.request.post(`${env.baseUrl}/movie/${movieId}/rating`, {
      ...authOptions,
      params: {
        ...(authOptions.params || {}),
        guest_session_id: guestSessionId,
      },
      data: {
        value,
      },
      headers: {
        ...(authOptions.headers || {}),
        'Content-Type': 'application/json;charset=utf-8',
      },
    });
  }
  
  async deleteMovieRating(
    movieId: number,
    guestSessionId: string,
    authType?: 'token' | 'apiKey'
  ) {
    const authOptions = getAuthOptions(authType);
  
    return this.request.delete(`${env.baseUrl}/movie/${movieId}/rating`, {
      ...authOptions,
      params: {
        ...(authOptions.params || {}),
        guest_session_id: guestSessionId,
      },
      headers: {
        ...(authOptions.headers || {}),
        'Content-Type': 'application/json;charset=utf-8',
      },
    });
  }
}