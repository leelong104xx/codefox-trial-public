import { Router } from 'express';
import { exec } from 'node:child_process';

const router = Router();

// Export a report as PDF.
router.get('/export', (req, res) => {
  exec('wkhtmltopdf ' + req.query.url + ' /tmp/out.pdf', () => res.sendFile('/tmp/out.pdf'));
});

export default router;
