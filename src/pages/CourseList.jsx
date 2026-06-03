import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { useNavigate } from 'react-router-dom';

const CourseList = () => {
  const navigate = useNavigate();
  
  const [courses, setCourses] = useState([
    { id: 1, title: 'React Basics', instructor: 'Ammu' },
    { id: 2, title: 'Advanced React', instructor: 'Dharshu' },
  ]);

  const [newCourse, setNewCourse] = useState({
    title: '',
    instructor: ''
  });

  const handleAddCourse = () => {
    if (newCourse.title && newCourse.instructor) {
      const newId = courses.length + 1;
      setCourses([...courses, { id: newId, ...newCourse }]);
      setNewCourse({ title: '', instructor: '' }); // Clear form
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Courses</h2>

      {/* Input Form */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Course Title"
          value={newCourse.title}
          onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Instructor Name"
          value={newCourse.instructor}
          onChange={(e) => setNewCourse({ ...newCourse, instructor: e.target.value })}
          style={{ marginRight: '10px' }}
        />
        <button onClick={handleAddCourse}>Add Course</button>
      </div>

      {/* Course Cards */}
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onClick={() => navigate(`/course/${course.id}`)}
        />
      ))}
    </div>
    

  );
};

export default CourseList;
