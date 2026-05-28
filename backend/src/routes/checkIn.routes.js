const express = require('express');
const { checkIn } = require('../controllers/checkIn.controller');

const router = express.Router();

router.post('/check-in', checkIn);

module.exports = router;