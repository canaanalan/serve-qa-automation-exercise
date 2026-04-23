import { test, expect } from '@playwright/test';
import { TmdbApi } from '../support/tmdbApi';
import { testData } from '../support/testData';

test('can create a guest session and add then delete a movie rating', async ({ request }) => {
  // Creates a temp user session, and uses that to validate adding and 
  // removing a rating 

  const tmdbApi = new TmdbApi(request);

  const guestSessionResponse = await tmdbApi.createGuestSession();
  expect(guestSessionResponse.status()).toBe(200);

  const guestSessionBody = await guestSessionResponse.json();
  expect(guestSessionBody.success).toBe(true);
  expect(guestSessionBody.guest_session_id).toBeTruthy();

  const guestSessionId = guestSessionBody.guest_session_id;

  const addRatingResponse = await tmdbApi.addMovieRating(
    testData.validMovieId,
    testData.ratingValue,
    guestSessionId
  );
  expect(addRatingResponse.status()).toBe(201);

  const addRatingBody = await addRatingResponse.json();
  expect(addRatingBody.success).toBe(true);

  const deleteRatingResponse = await tmdbApi.deleteMovieRating(
    testData.validMovieId,
    guestSessionId
  );
  expect(deleteRatingResponse.status()).toBe(200);

  const deleteRatingBody = await deleteRatingResponse.json();
  expect(deleteRatingBody.success).toBe(true);
});