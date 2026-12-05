import * as db from './db.js';

const format = ({username, ...post}) => ({
  'author': username,
  ...post,
});

/**
 * Retrieve all posts that can be seen by the user
 * @param {string} id user id
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveAllPosts(id) {
  const posts = await db.retrieveAllPosts(id);
  return posts.map((post) => format(post));
}

/**
 * Retrieve all posts created by the user
 * @param {string} id user id
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveUserPosts(id) {
  const posts = await db.retrieveUserPosts(id);
  return posts.map((post) => format(post));
}

/**
 * Retrieve all posts from a group for the user
 * @param {string} id user id
 * @param {string} group group name
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveGroupPosts(id, group) {
  const posts = await db.retrieveGroupPosts(id, group);
  return posts.map((post) => format(post));
}

/**
 * Checks if user is a member of a group
 * @param {string} id user id
 * @param {string} group group name
 * @returns {boolean} true if user is member of group, false otherwise
 */
export async function isMember(id, group) {
  const groups = await db.retrieveGroupsById(id);
  return groups.map((group) => group.name).includes(group);
}
