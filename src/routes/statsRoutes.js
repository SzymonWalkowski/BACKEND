const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

router.get('/popular', statsController.getMostPlayedTracks);

module.exports = router;