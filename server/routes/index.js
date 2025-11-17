const express = require('express');
const router = express.Router();

router.use('/posts', require('./postRoutes'));
router.use('/categories', require('./categoryRoutes'));

module.exports = router;
