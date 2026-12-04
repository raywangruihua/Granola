import * as db from './db.js';

/**
 * Retrieve all posts that can be seen by the user
 * @param {string} id user id
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveAll(id) {
  const posts = await db.retrieveAllPosts(id);

  return posts.map((post) => ({
    'id': post['id'],
    'username': post['username'],
    'time': post['data']['time'],
    'content': post['data']['content'],
  }));
}

/**
 * Retrieve all posts from a group for the user
 * @param {string} user user id
 * @param {string} group group name
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieve(user, group) {
  const posts = await db.retrieveAllGroupPosts(user, group);

  return posts.map((post) => ({
    'id': post['id'],
    'username': post['username'],
    'group': post['group'],
    'time': post['data']['time'],
    'content': post['data']['content'],
  }));
}

/**
 * Checks if user is a member of a group
 * @param {string} user user id
 * @param {string} group group name
 * @returns {boolean} true if user is member of group, false otherwise
 */
export async function isMember(user, group) {
  const groups = await db.retrieveAllGroupsById(user);
  return groups.map((group) => group.name).includes(group);
}
