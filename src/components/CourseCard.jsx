import React from 'react';

const CourseCard = ({ course, onClick }) => {
  return (
    <div onClick={onClick} style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      margin: '10px 0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      transition: 'transform 0.2s'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
    >
      <h3 style={{ margin: '0', color: '#007bff' }}>{course.title}</h3>
      <p style={{ margin: '5px 0 0' }}>Instructor: {course.instructor}</p>
    </div>
  );
};

export default CourseCard;
