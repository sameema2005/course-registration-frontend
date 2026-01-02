import React, { useEffect, useState } from 'react';
import { fetchCourses } from '../services/courseService';

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCourses = async () => {
      try {
        const data = await fetchCourses();
        setCourses(data || []);
      } catch (err) {
        setError(err?.message || 'Failed to load courses');
      } finally {
        setLoading(false);
      }
    };

    getCourses();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="home">
      <h1>Available Courses</h1>
      <div className="course-list">
        {courses.map(course => (
          <div key={course.cid ?? course.id} className="course-card">
            <h2>{course.coursename ?? course.name}</h2>
            <p>Duration: {course.duration ?? '—'}</p>
            <p>Amount: ${course.amount ?? '—'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;