import React, { useState } from 'react';

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (name.trim() === '' || course.trim() === '') {
      alert('Both fields are required.');
      return;
    }

    const newStudent = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(), // Best practice for unique IDs
      name: name.trim(),
      course: course.trim().toUpperCase() // Standardize course formatting
    };

    onAddStudent(newStudent);
    
    // Reset form
    setName('');
    setCourse('');
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="studentName">Full Name</label>
        <input 
          id="studentName"
          type="text" 
          placeholder="example: Juan Dela Cruz" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="courseName">Course</label>
        <input 
          id="courseName"
          type="text" 
          placeholder="example: BSIT" 
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Register Student
      </button>
    </form>
  );
}

export default StudentForm;