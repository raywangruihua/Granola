import * as authModel from '../model/auth.js';

/**
 * Verify authentication token of request
 * @param {object} req Request
 * @param {object} res Response
 * @param {object} next next function to execute
 * @returns {object} Response
 */
export async function check(req, res, next) {
  try {
    const cookies = req['headers']['cookie']
        .split('; ')
        .filter((cookie) => cookie.startsWith('authToken='));
    const token = cookies[0].replace('authToken=', '');
    authModel.verify(token);
    next();
  } catch {
    return res.sendStatus(401);
  }
}
