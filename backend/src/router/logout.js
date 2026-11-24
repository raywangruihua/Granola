/**
 * POST /api/v0/logout route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function logout(req, res) {
  res.cookie('authToken', '', {
    httpOnly: true,
    sameSite: 'Strict',
    expires: new Date(),
  });
  res.status(200).end();
};
