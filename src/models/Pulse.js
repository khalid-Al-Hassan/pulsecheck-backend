const mongoose = require('mongoose');

const pulseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bpm: {
      type: Number,
      required: [true, 'Please add pulse rate (BPM)'],
    },
    bloodPressure: {
      systolic: { type: Number },
      diastolic: { type: Number },
    },
    note: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Pulse', pulseSchema);