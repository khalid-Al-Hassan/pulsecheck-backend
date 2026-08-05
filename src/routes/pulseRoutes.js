const express = require('express');
const router = express.Router();
const {
  getPulses,
  createPulse,
  updatePulse,
  deletePulse,
} = require('./pulseController');

// Route for /api/pulses
router.route('/')
  .get(getPulses)
  .post(createPulse);

// Route for /api/pulses/:id
router.route('/:id')
  .put(updatePulse)
  .delete(deletePulse);

module.exports = router;