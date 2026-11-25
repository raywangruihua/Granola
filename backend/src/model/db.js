import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  host: 'localhost',
  port: 5432,
  database: process.env.POSTGRES_DB,
});

/**
 * Retrieve user by credentials
 * @param {string} username username
 * @param {string} password password
 * @returns {Promise<object|undefined>} user
 */
export async function retrieveUserByCredentials(username, password) {
  const query = {
    text: `
      SELECT * FROM users
      WHERE data->>'username'=$1 AND data->>'password'=$2`,
    values: [username, password],
  };
  const result = await pool.query(query);
  if (result.rows.length === 0) return undefined;
  return result.rows[0];
}

/**
 * Retrieve all posts
 * @returns {Promise<Array>} all posts sorted by most recent first
 */
export async function retrieveAllPosts() {
  const query = {
    text: `
      SELECT posts.id,
             users.data->>'username' AS username,
             posts.data
      FROM posts 
      INNER JOIN users ON posts.users=users.id 
      ORDER BY (posts.data->>'time')::timestamptz DESC`,
    values: [],
  };
  const result = await pool.query(query);
  return result.rows;
}
