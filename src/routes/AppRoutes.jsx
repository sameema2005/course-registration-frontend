import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from '../pages/Home';
import CourseRegistration from '../pages/CourseRegistration';
import EnrolledStudents from '../pages/EnrolledStudents';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const AppRoutes = () => {
  return (
    <Router>
      <Header />
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/register" component={CourseRegistration} />
        <Route path="/enrolled" component={EnrolledStudents} />
      </Switch>
      <Footer />
    </Router>
  );
};

export default AppRoutes;