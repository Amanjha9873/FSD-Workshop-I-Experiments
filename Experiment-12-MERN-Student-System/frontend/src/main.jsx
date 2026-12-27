import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getStudents, addStudent, deleteStudent } from './studentService';

const empty = { rollNo: '', name: '', age: '', branch: '' };

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');

  const load = () => getStudents().then(setStudents).catch((e) => setMessage(e.message));
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(empty);
      setMessage('Student added');
      load();
    } catch (err) { setMessage(err.message); }
  }

  async function remove(id) {
    try {
      await deleteStudent(id);
      setMessage('Student deleted');
      load();
    } catch (err) { setMessage(err.message); }
  }

  return (
    <main style={{ maxWidth: 640, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Student Management System</h1>
      <form onSubmit={submit}>
        {Object.keys(empty).map((key) => (
          <input key={key} required placeholder={key} type={key === 'age' ? 'number' : 'text'}
            value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            style={{ width: 110, marginRight: 8, padding: 6 }} />
        ))}
        <button>Add Student</button>
      </form>
      <p>{message}</p>
      <h2>Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id} style={{ marginBottom: 8 }}>
            {s.rollNo}: {s.name}, {s.age}, {s.branch}{' '}
            <button onClick={() => remove(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
