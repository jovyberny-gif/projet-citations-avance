// tests/api.test.js
jest.mock('node-fetch');
const fetch = require('node-fetch');
const { Response } = jest.requireActual('node-fetch'); // pour construire la réponse
const getCitation = require('../src/api');

test('L\'API retourne une citation valide', async () => {
  const fakeData = [{ q: "Test quote", a: "Author" }];
  fetch.mockResolvedValue(new Response(JSON.stringify(fakeData)));

  const result = await getCitation();
  expect(typeof result).toBe('string');
  expect(result.length).toBeGreaterThan(10);
  expect(result).toContain("Test quote");
});

