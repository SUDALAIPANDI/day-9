import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", rollNo: "", department: "", marks: "" });

  // Fetch students
  useEffect(() => {
    axios.get("http://localhost:5000/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add student
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/students", form)
      .then(res => {
        setStudents([...students, res.data]);
        setForm({ name: "", rollNo: "", department: "", marks: "" });
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="App">
      <h1>🎓 Student Management System</h1>
      
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="rollNo" placeholder="Roll No" value={form.rollNo} onChange={handleChange} />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
        <input name="marks" placeholder="Marks" value={form.marks} onChange={handleChange} />
        <button type="submit">Add Student</button>
      </form>

      <h2>📋 Student List</h2>
      <ul>
        {students.map(s => (
          <li key={s._id}>{s.name} - {s.rollNo} - {s.department} - {s.marks}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
