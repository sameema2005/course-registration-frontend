import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCourses } from '../services/courseService';
import { registerStudent } from '../services/studentService';
import Button from '../components/common/Button';
import FormField from '../components/common/FormField';

const CourseRegistration = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const courseList = await fetchCourses();
        setCourses(courseList || []);
      } catch (err) {
        console.error('Failed to load courses', err);
        setCourses([]);
      }
    };
    loadCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!studentName || !email || !selectedCourse) {
      setError('All fields are required');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Enter a valid email address');
      return;
    }

    try {
      await registerStudent({
        coursename: selectedCourse,
        name: studentName,
        emailid: email,
      });

      setSuccess('Registration successful');
      // clear form
      setStudentName('');
      setEmail('');
      setSelectedCourse('');

      // go to enrolled list (it fetches on mount)
      navigate('/enrolled-students');
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="course-registration">
      <h2>Course Registration</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <form onSubmit={handleSubmit}>
        <FormField
          label="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          required
        />
        <FormField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="course">Select Course</label>
        <select
          id="course"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          required
        >
          <option value="">Select a course</option>
          {courses.map((course, idx) => (
            <option
              key={course.cid ?? course.id ?? course.coursename ?? idx}
              value={course.coursename ?? course.name}
            >
              {course.coursename ?? course.name}
            </option>
          ))}
        </select>
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
};

export default CourseRegistration;