import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true }
}, { timestamps: true }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/students', async (req, res, next) => {
  try { res.json(await Student.find()); } catch (e) { next(e); }
});

app.post('/api/students', async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); }
});

app.delete('/api/students/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});

// React build (Docker image mein public folder)
app.use(express.static('public'));
app.use((err, req, res, next) => res.status(400).json({ message: err.message }));

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Server running on port ${port}`));
} catch (e) {
  console.error('MongoDB connection failed:', e.message);
  process.exit(1);
}
