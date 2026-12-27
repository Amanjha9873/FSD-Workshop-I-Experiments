import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());
app.get('/', (req, res) => res.send('Student API is running'));

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true }
}, { timestamps: true }));

app.post('/students', async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

app.get('/students', async (req, res) => {
  res.json(await Student.find());
});

app.put('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body,
    { returnDocument: 'after', runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
});

app.delete('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
});

// invalid input ya galat id
app.use((err, req, res, next) => res.status(400).json({ message: err.message }));

await mongoose.connect(process.env.MONGODB_URI);
console.log('MongoDB connected');
app.listen(process.env.PORT, () => console.log(`API running on port ${process.env.PORT}`));

