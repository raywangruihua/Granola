import * as model from '../model/posts.js';

/**
 * GET /api/v0/posts route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function retrieveAll(req, res) {
  if (req.query.group) {
    const isMember = await model.isMember(req.user.id, req.query.group);
    if (isMember) {
      res.status(200).json(await model.retrieve(req.user.id, req.query.group));
    } else {
      res.status(401).send();
    }
  } else {
    res.status(200).json(await model.retrieveAll(req.user.id));
  }
}
