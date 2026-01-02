import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Course Registration System</h1>
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/register">Register for Course</Link>
          </li>
          <li>
            <Link to="/enrolled-students">Enrolled Students</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;