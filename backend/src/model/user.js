import * as db from './db.js';

/**
 * Retrieve user by credentials
 * @param {string} username username
 * @param {string} password password
 * @returns {object|undefined} user
 */
export async function retrieveByCredentials(username, password) {
  return await db.retrieveUserByCredentials(username, password);
}
