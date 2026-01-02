import React, { useEffect, useState } from 'react';
import { fetchEnrolledStudents } from '../services/studentService';

const EnrolledStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await fetchEnrolledStudents();
        setStudents(data || []);
      } catch (err) {
        setError(err?.message || 'Failed to load enrolled students');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="enrolled-students">
      <h1>Enrolled Students</h1>
      <table>
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Student Name</th>
            <th>Email ID</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id ?? student.emailid ?? Math.random()}>
              <td>{student.coursename ?? student.courseName ?? student.course}</td>
              <td>{student.name ?? student.studentName}</td>
              <td>{student.emailid ?? student.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnrolledStudents;