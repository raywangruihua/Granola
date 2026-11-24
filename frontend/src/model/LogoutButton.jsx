export const logout = async () => {
  await fetch('http://localhost:3010/api/v0/logout', {
    method: 'POST',
    credentials: 'include',
  });
  return undefined;
};
