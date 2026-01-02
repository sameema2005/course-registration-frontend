export const validateRequired = (value) => {
  return value.trim() !== '';
};

export const validateEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

export const validateCourseSelection = (course) => {
  return course !== null && course !== undefined;
};