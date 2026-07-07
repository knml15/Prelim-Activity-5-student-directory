import React from 'react';
import StudentCard from './StudentCard';

function StudentList({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students enrolled yet. Use the form above to add one!</p>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard 
          key={student.id} 
          student={student} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}

export default StudentList;