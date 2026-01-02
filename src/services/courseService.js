import api from './api';

export const fetchCourses = async () => {
  try {
    // backend endpoint per your backend details
    const res = await api.get('/course');
    return res.data;
  } catch (err) {
    // fallback to other possible paths
    try {
      const res2 = await api.get('/api/courses');
      return res2.data;
    } catch (err2) {
      throw new Error('Error fetching courses: ' + (err.response?.status || err.message));
    }
  }
};

export default { fetchCourses };