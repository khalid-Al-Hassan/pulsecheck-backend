const Pulse = require('./Pulse'); // Pulse.js একই ফোল্ডারে থাকলে

// Get all pulses
const getPulses = async (req, res) => {
  try {
    const pulses = await Pulse.find();
    res.status(200).json(pulses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new pulse
const createPulse = async (req, res) => {
  try {
    const { bpm, note } = req.body;
    const pulse = await Pulse.create({ bpm, note });
    res.status(201).json(pulse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update pulse by ID
const updatePulse = async (req, res) => {
  try {
    const pulse = await Pulse.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!pulse) {
      return res.status(404).json({ message: 'Pulse not found' });
    }

    res.status(200).json(pulse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete pulse by ID
const deletePulse = async (req, res) => {
  try {
    const pulse = await Pulse.findByIdAndDelete(req.params.id);

    if (!pulse) {
      return res.status(404).json({ message: 'Pulse not found' });
    }

    res.status(200).json({ message: 'Pulse deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPulses,
  createPulse,
  updatePulse,
  deletePulse,
};