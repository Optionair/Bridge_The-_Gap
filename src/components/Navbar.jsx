import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  return (
    <div className="navbar">
      <div className="logo">Bridge the Gap</div>
      <ul>
        <li className={isActive('/home') ? 'active' : ''}>
          <Link to="/home">
            <i className="fa fa-home"></i> Home
          </Link>
        </li>
        <li className={isActive('/matching') ? 'active' : ''}>
          <Link to="/matching">
            <i className="fa fa-heart"></i> Matching
          </Link>
        </li>
        <li className={isActive('/messages') ? 'active' : ''}>
          <Link to="/messages">
            <i className="fa fa-envelope"></i> Messages
          </Link>
        </li>
        <li className={isActive('/notifications') ? 'active' : ''}>
          <Link to="/notifications">
            <i className="fa fa-bell"></i> Notifications
          </Link>
        </li>
        <li className={isActive('/profile') ? 'active' : ''}>
          <Link to="/profile">
            <i className="fa fa-user"></i> Profile
          </Link>
        </li>
        <li>
          <Link to="/login">
            <i className="fa fa-sign-out-alt"></i> Logout
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;