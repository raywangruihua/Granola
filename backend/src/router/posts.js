import * as model from '../model/posts.js';

/**
 * GET /api/v0/posts route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function retrieve(req, res) {
  if (req.query.group) {
    if (req.query.group === 'My Posts') {
      res.status(200).json(await model.retrieveUserPosts(req.user.id));
    } else if (await model.isMember(req.user.id, req.query.group)) {
      res.status(200).json(await model
          .retrieveGroupPosts(req.user.id, req.query.group));
    } else {
      res.status(401).send();
    }
  } else {
    res.status(200).json(await model.retrieveAllPosts(req.user.id));
  }
}
