import jwt from 'jsonwebtoken';

/** Every route below needs a signed-in user. */
export function requireUser(req, res, next) {
  try {
    const { sub, name } = jwt.verify(req.get('authorization')?.replace('Bearer ', '') ?? '', process.env.JWT_SECRET, { algorithms: ['HS256'] });
    req.user = { id: Number(sub), name };
    next();
  } catch {
    res.status(401).json({ error: 'Sign in first' });
  }
}
