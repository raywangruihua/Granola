/**
 * /api/v0/logout route handler
 * @param {object} req Request
 * @param {object} res Response
 */
export async function logout(req, res) {
  const oneDayAgo = new Date(Date.now() - (24 * 60 * 60 * 1000));
  res.cookie('authToken', '', {
    httpOnly: true,
    sameSite: 'Strict',
    expires: oneDayAgo,
  });
  res.status(200).send();
};
