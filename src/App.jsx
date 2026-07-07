import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);

  const handleAddStudent = (newStudent) => {
    setStudents(prevStudents => [...prevStudents, newStudent]);
  };

  const handleDeleteStudent = (id) => {
    setStudents(prevStudents => prevStudents.filter(student => student.id !== id));
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Student Directory</h1>
        {/* Bonus Requirement: Counter */}
        <div className="counter-badge">
          Total Registered: {students.length}
        </div>
      </header>

      <main>
        <StudentForm onAddStudent={handleAddStudent} />
        
        <StudentList 
          students={students} 
          onDelete={handleDeleteStudent} 
        />
      </main>
    </div>
  );
}

export default App;