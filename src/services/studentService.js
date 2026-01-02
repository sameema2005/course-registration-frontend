import api from './api';

// send form-encoded params (matches many Spring controllers that expect parameters)
export const registerStudent = async ({ coursename, name, emailid }) => {
  try {
    const params = new URLSearchParams();
    if (coursename) params.append('coursename', coursename);
    if (name) params.append('name', name);
    if (emailid) params.append('emailid', emailid);

    const res = await api.post('/courses/register', params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const fetchEnrolledStudents = async () => {
  try {
    const res = await api.get('/courses/enrolled');
    return res.data;
  } catch (error) {
    throw error;
  }
};

export default { registerStudent, fetchEnrolledStudents };