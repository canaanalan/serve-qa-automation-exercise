import { test, expect } from '@playwright/test';
import { TmdbApi } from '../support/tmdbApi';
import { testData } from '../support/testData';

test('returns expected movie details for a valid movie id', async ({ request }) => {
  // Confirms a known movie ID returns a successful response and core movie metadata.
  // This is a key regression test to ensure confidence that the movie details
  // endpoint works for a valid resource.

  const tmdb = new TmdbApi(request);
  const response = await tmdb.getMovieDetails(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(body.title).toBeTruthy();
  expect(body.original_language).toBeTruthy();
});

test('returns error for invalid movie id', async ({ request }) => {
  // Confirms the API returns an error response when requesting
  // a movie that does not exist. This is important when considering integration feasibility,
  // from a 3rd party standpoint and any service consuming this api, there could be legitimate cases where 
  // a movie ID is no longer valid or is not formatted correctly. Missing error handling could 
  // cause major issues for end users or client integrations. 

  const tmdb = new TmdbApi(request);
  const response = await tmdb.getMovieDetails(testData.invalidMovieId);

  expect(response.status()).not.toBe(200);

  const body = await response.json();
  expect(body.status_message).toBeTruthy();
});

test('returns videos collection structure for a valid movie id', async ({ request }) => {
  // Confirms the API returns video metadata for a known movie. In terms this is a 
  // key UI/UX feature for integrations. Having trailers or supporting videos is critical for 
  // a movie browsing platform. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getMovieVideos(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(Array.isArray(body.results)).toBe(true);
});

test('returns images for a valid movie id', async ({ request }) => {
  // Confirms the API returns image metadata that can support a richer
  // user experience. This is an important piece in modern consumer-facing applications.

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getMovieImages(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(Array.isArray(body.backdrops)).toBe(true);
  expect(Array.isArray(body.posters)).toBe(true);
});

test('returns reviews collection structure for a valid movie id', async ({ request }) => {
  // Confirms the API returns a valid reviews collection for a known movie. This another regression of a key 
  // feature of this endpoint. Reviews are critical for movie discovery. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getMovieReviews(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.results)).toBe(true);
  expect(body).toHaveProperty('page');
  expect(body).toHaveProperty('total_results');
  expect(body).toHaveProperty('total_pages');
});

test('returns watch provider availability for a valid movie id', async ({ request }) => {
  // Confirms the API returns watch provider data for a movie, which helps determine where 
  // content is available to watch. When I use rotten tomatoes (a frequently visited site for me)
  // filtering by watch provider is a main feature I use. I'd imagine any integration with this 
  // api would also find this a key piece of functionality. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getWatchProviders(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(body.results).toBeTruthy();

  const regions = Object.keys(body.results);
  expect(regions.length).toBeGreaterThan(0);
});