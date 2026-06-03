import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      backgroundColor: '#343a40',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>🎓 Course Management</span>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/courses" style={{ color: 'white', textDecoration: 'none' }}>Courses</Link>
        <Link to="/add" style={{ color: 'white', textDecoration: 'none' }}>Add Course</Link>
        <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>

      </div>
    </nav>
  );
};

export default Navbar;
