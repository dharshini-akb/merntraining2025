import React, { useState } from 'react';

const AddCourse = () => {
  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');

  const handleAdd = () => {
    alert(`New course added:\n${title} by ${instructor}`);
    setTitle('');
    setInstructor('');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h2>Add a New Course</h2>
      <input
        type="text"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: 'block', width: '100%', marginBottom: '10px' }}
      />
      <input
        type="text"
        placeholder="Instructor"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
        style={{ display: 'block', width: '100%', marginBottom: '10px' }}
      />
      <button onClick={handleAdd}>Add Course</button>
    </div>
  );
};

export default AddCourse;
