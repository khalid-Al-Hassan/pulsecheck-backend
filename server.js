const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 1. CORS সম্পূর্ণ এনাবল করা (ব্রাউজার ব্লক হওয়া বন্ধ করবে)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// 2. MongoDB কানেকশন
const MONGO_URI = 'mongodb://127.0.0.1:27017/pulsecheck';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// 3. Schema & Model
const pulseSchema = new mongoose.Schema({
  bpm: { type: Number, required: true },
  note: { type: String },
  bloodPressure: {
    systolic: { type: Number },
    diastolic: { type: Number }
  }
}, { timestamps: true });

const Pulse = mongoose.model('Pulse', pulseSchema);

// 4. API Routes
app.get('/api/pulses', async (req, res) => {
  try {
    const pulses = await Pulse.find().sort({ createdAt: -1 });
    res.json(pulses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/pulses', async (req, res) => {
  try {
    const newPulse = new Pulse(req.body);
    await newPulse.save();
    res.status(201).json(newPulse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/pulses/:id', async (req, res) => {
  try {
    await Pulse.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Server Run (0.0.0.0 দিয়ে Mac-এর IP লুপব্যাক ঠিক করা হয়েছে)
const PORT = 5010;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});