import * as db from './db.js';

/**
 * Retrieve all posts
 * @returns {Promise<Array>} array of posts
 */
export async function retrieveAll() {
  const posts = await db.retrieveAllPosts();
  return posts.map((post) => ({
    'id': post['id'],
    'username': post['username'],
    'time': post['data']['time'],
    'content': post['data']['content'],
  }));
}
