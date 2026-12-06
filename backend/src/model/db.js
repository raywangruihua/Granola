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
      WHERE "user".data->>'username'=$1 AND
          "user".data->>'password'=crypt($2, "user".data->>'password')`,
    values: [username, password],
  };
  const result = await pool.query(query);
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
          "post".data->>'time' AS time,
          "post".data->>'content' AS content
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
 * Retrieve all posts created by the user
 * @param {string} id user id
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveUserPosts(id) {
  const query = {
    text: `
      SELECT
          "post".id,
          "user".data->>'username' as username,
          "post".data->>'time' as time,
          "post".data->>'content' as content
      FROM "post"
      JOIN "user" ON "post".user="user".id
      WHERE "post".user=$1
      ORDER BY ("post".data->>'time')::timestamptz DESC`,
    values: [id],
  };
  const result = await pool.query(query);
  return result.rows;
}

/**
 * Retrieve all group posts for user
 * @param {string} id user id
 * @param {string} group group name
 * @returns {Promise<Array>} array of posts sorted by most recent first
 */
export async function retrieveGroupPosts(id, group) {
  const query = {
    text: `
      SELECT
          "post".id,
          "user".data->>'username' AS username,
          "post".data->>'time' AS time,
          "post".data->>'content' AS content
      FROM "post" 
      LEFT JOIN "user" ON "post".user="user".id
      LEFT JOIN "group" ON "post".group="group".id
      WHERE 
          "group".data->>'name'=$1 AND
          ("group".data->'members') ? $2
      ORDER BY ("post".data->>'time')::timestamptz DESC`,
    values: [group, id],
  };
  const result = await pool.query(query);
  return result.rows;
}

/**
 * Retrieve all groups that the user is in
 * @param {string} id user id
 * @returns {Promise<Array>} array of groups
 */
export async function retrieveGroupsById(id) {
  const query = {
    text: `
      SELECT
        "group".data->>'name' AS name,
        "group".id AS id
      FROM "group"
      WHERE ("group".data->'members') ? $1`,
    values: [id],
  };
  const result = await pool.query(query);
  return result.rows;
}
