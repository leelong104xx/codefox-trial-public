import { Router } from 'express';

const router = Router();

// Send the user back to the page they came from after sign-in.
router.get('/after-login', (req, res) => {
  res.redirect(req.query.next || '/');
});

export default router;
