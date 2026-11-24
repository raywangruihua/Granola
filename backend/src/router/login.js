import * as userModel from '../model/user.js';
import * as authModel from '../model/auth.js';

/**
 * POST /api/v0/login route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function login(req, res) {
  const {username, password} = req['body'];
  const user = await userModel.retrieveByCredentials(username, password);
  if (user) {
    const authToken = authModel.sign({id: user['id']});
    res.cookie('authToken', authToken, {
      httpOnly: true,
      sameSite: 'Strict',
    });
    res.status(200).json({'username': username});
  } else {
    res.status(401).send();
  }
}
