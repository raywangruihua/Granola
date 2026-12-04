import * as db from './db.js';

/**
 * Retrieve user by credentials
 * @param {string} username username
 * @param {string} password password
 * @returns {Promise<object|undefined>} user
 */
export async function retrieveByCredentials(username, password) {
  return await db.retrieveUserByCredentials(username, password);
}

/**
 * Retrieve user by id
 * @param {string} id id
 * @returns {Promise<object|undefined>} user
 */
export async function retrieveById(id) {
  return await db.retrieveUserById(id);
}
