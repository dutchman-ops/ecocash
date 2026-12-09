const { listUsers, addUser, removeUser } = require('../lib/store');

module.exports = async (req, res) => {
  // GET - list users
  if (req.method === 'GET') {
    const users = await listUsers().catch(() => null);
    return res.status(200).json({ users, count: users ? users.length : null });
  }
  // POST - add user: { action: 'add', id: '...' }
  // POST - remove user: { action: 'remove', id: '...' }
  if (req.method === 'POST') {
    const { action, id } = req.body || {};
    if (!id) return res.status(400).json({ error: 'Missing id' });
    if (action === 'add') {
      const result = await addUser(String(id)).catch(() => null);
      return res.status(200).json({ ok: result !== null, added: result });
    }
    if (action === 'remove') {
      const result = await removeUser(String(id)).catch(() => null);
      return res.status(200).json({ ok: result !== null, removed: result });
    }
    return res.status(400).json({ error: 'Invalid action' });
  }
  return res.status(405).end();
};
