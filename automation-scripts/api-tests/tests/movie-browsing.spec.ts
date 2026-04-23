import { test, expect } from '@playwright/test';
import { TmdbApi } from '../support/tmdbApi';
import { testData } from '../support/testData';

test('returns movie search results for a valid query', async ({ request }) => {
  // Confirms the search endpoint returns a successful response and
  // includes results for a valid movie search term. This is basic and key regression check. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.searchMovies(testData.validSearchTerm);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.results)).toBe(true);
  expect(body.results.length).toBeGreaterThan(0);
  expect(body.page).toBe(1);
  expect(body.total_results).toBeGreaterThan(0);
});

test('returns at least one result relevant to the search term', async ({ request }) => {
  // When using a valid search term, the search term is included in the results. 
  // Searching for titles would be a critical user flow. This is a separate endpoint,
  // but in a real world scenario it's a vital resource for the movie endpoint. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.searchMovies(testData.validSearchTerm);

  expect(response.status()).toBe(200);

  const body = await response.json();
  const term = testData.validSearchTerm.toLowerCase();

  expect(
    body.results.some((movie: any) =>
      [movie.title, movie.original_title].some(title =>
        title?.toLowerCase().includes(term)
      )
    )
  ).toBe(true);
});

test('returns alternative titles for a valid movie id', async ({ request }) => {
  // This confirms the alternative endpoint returns results when using a valid movieID
  // I think this is important, because with an endpoint like that being able to discover and browse 
  // titles is likely a key function for any integration with this API

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getAlternativeTitles(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(Array.isArray(body.titles)).toBe(true);
});

test('returns keywords for a valid movie id', async ({ request }) => {
  // Confirms keyword data is returned for a known movie. This is also a key integration 
  // feature, being able to group and identify movies enable a more seamless browsing and searching experience. 
  // I am an avid movie searcher :), and being able to browse based on metadata such 
  // as keywords is very helpful when you may not be 100% sure what it is you're searching for yet. 
  // (A common case when) looking for a film to watch. 

  const tmdbApi = new TmdbApi(request);
  const response = await tmdbApi.getMovieKeywords(testData.validMovieId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(testData.validMovieId);
  expect(Array.isArray(body.keywords)).toBe(true);
});