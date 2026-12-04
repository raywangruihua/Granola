import * as authModel from '../model/auth.js';
import * as userModel from '../model/user.js';

/**
 * Verify authentication token of request
 * @param {object} req Request
 * @param {object} res Response
 * @param {object} next next function to execute
 * @returns {object} Response
 */
export async function check(req, res, next) {
  try {
    const data = authModel.verify(req.cookies.authToken);
    req['user'] = await userModel.retrieveById(data['id']);
    next();
  } catch {
    return res.sendStatus(401);
  }
}
