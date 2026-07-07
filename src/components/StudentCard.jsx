import React from 'react';

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <div className="student-info">
        <h3>{student.name}</h3>
        <p>Course: {student.course}</p>
      </div>
      <button 
        className="btn btn-danger" 
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name}`}
      >
        Remove Student
      </button>
    </div>
  );
}

export default StudentCard;