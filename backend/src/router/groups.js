import * as model from '../model/groups.js';

/**
 * GET /api/v0/groups route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function retrieveAll(req, res) {
  res.status(200).json(await model.retrieveAllById(req.user.id));
}
