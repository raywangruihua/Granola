import * as db from './db.js';

/**
 * Retrieve all groups that the user is in by id
 * @param {string} id id
 * @returns {Promise<Array>} array of groups
 */
export async function retrieveAllById(id) {
  return await db.retrieveAllGroupsById(id);
}
