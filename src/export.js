const { exec } = require('child_process');

// GET /export?name=report  -> zips one report folder
module.exports = (app) => {
  app.get('/export', (req, res) => {
    exec('zip -r /tmp/' + req.query.name + '.zip reports/' + req.query.name, (err) => {
      if (err) return res.status(500).send(String(err));
      res.download('/tmp/' + req.query.name + '.zip');
    });
  });
};
