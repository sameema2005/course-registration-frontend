import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CourseRegistration from './pages/CourseRegistration';
import EnrolledStudents from './pages/EnrolledStudents';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="app">
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/enrolled-students">Enrolled</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<CourseRegistration />} />
          <Route path="/enrolled-students" element={<EnrolledStudents />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;