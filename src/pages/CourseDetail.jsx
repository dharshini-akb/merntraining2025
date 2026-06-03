import React from 'react';
import { useParams } from 'react-router-dom';

const courseData = {
  1: { title: 'React Basics', instructor: 'Ammu', description: 'Intro to React.' },
  2: { title: 'Advanced React', instructor: 'Dharshu', description: 'Hooks, Context, etc.' },
};

const CourseDetail = () => {
  const { id } = useParams();
  const course = courseData[id];

  if (!course) return <p>Course not found</p>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p>{course.description}</p>
    </div>
  );
};

export default CourseDetail;
