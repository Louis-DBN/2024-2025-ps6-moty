import { request as playwrightRequest } from '@playwright/test';
import { testApiUrl } from 'e2e/e2e.config';

export async function createTestPlayer(firstName: string, lastName: string, overrides = {}) {
  const defaultPlayer = {
    firstName: firstName,
    lastName: lastName,
    disability: "Dyslexie",
    dateOfBirth: "2018-11-11",
    note: ""
  };
  const playerData = { ...defaultPlayer, ...overrides };

  const requestContext = await playwrightRequest.newContext();
  const response = await requestContext.post(`${testApiUrl}/api/players`, { data: playerData });

  if (!response.ok()) throw new Error('Failed to create player');

  return await response.json();
}

export async function deleteTestPlayer(playerId: string) {
  const requestContext = await playwrightRequest.newContext();
  const response = await requestContext.delete(`${testApiUrl}/api/players/${playerId}`);
  if (!response.ok()) throw new Error('Failed to delete player');
}
