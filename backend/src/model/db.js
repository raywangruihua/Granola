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
      SELECT * FROM "user"
      WHERE data->>'username'=$1 AND data->>'password'=$2`,
    values: [username, password],
  };
  const result = await pool.query(query);
  if (result.rows.length === 0) return undefined;
  return result.rows[0];
}

/**
 * Retrieve user by id
 * @param {string} id id
 * @returns {Promise<object|undefined>} user
 */
export async function retrieveUserById(id) {
  const query = {
    text: `
      SELECT * FROM "user"
      WHERE id=$1`,
    values: [id],
  };
  const result = await pool.query(query);
  return result.rows[0];
}

/**
 * Retrieve all posts that can be seen by the user
 * @param {string} id user id
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveAllPosts(id) {
  const query = {
    text: `
      SELECT
          "post".id,
          "user".data->>'username' AS username,
          "group".data->>'name' AS name,
          "post".data
      FROM "post" 
      LEFT JOIN "user" ON "post".user="user".id
      LEFT JOIN "group" ON "post".group="group".id
      WHERE
          "post".group IS NULL OR
          ("group".data->'members') ? $1
      ORDER BY ("post".data->>'time')::timestamptz DESC`,
    values: [id],
  };
  const result = await pool.query(query);
  return result.rows;
}

/**
 * Retrieve all group posts for user
 * @param {string} user user id
 * @param {string} group group name
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveAllGroupPosts(user, group) {
  const query = {
    text: `
      SELECT
          "post".id,
          "user".data->>'username' AS username,
          "group".data->>'name' AS name,
          "post".data
      FROM "post" 
      LEFT JOIN "user" ON "post".user="user".id
      LEFT JOIN "group" ON "post".group="group".id
      WHERE 
          "group".data->>'name'=$1 AND
          ("group".data->'members') ? $2
      ORDER BY ("post".data->>'time')::timestamptz DESC`,
    values: [group, user],
  };
  const result = await pool.query(query);
  return result.rows;
}

/**
 * Retrieve all groups that the user is in
 * @param {string} user user id
 * @returns {Promise<Array>} array of groups
 */
export async function retrieveAllGroupsById(user) {
  const query = {
    text: `
      SELECT
        "group".data->>'name' AS name,
        "group".id AS id
      FROM "group"
      WHERE ("group".data->'members') ? $1`,
    values: [user],
  };
  const result = await pool.query(query);
  return result.rows;
}
