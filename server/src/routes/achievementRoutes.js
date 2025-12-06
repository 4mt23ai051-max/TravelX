const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');

router.get('/', async (req, res) => {
  const achievements = await Achievement.find({});
  res.json(achievements);
});

module.exports = router;