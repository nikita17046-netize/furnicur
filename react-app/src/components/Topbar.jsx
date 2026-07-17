import React from 'react';
import { Link } from 'react-router-dom';

const Topbar = () => {
  return (
    <div className="topbar">
      <span>Premium Building Materials Since 2010</span>
      <Link to="/products" className="topbar-btn">BROWSE PRODUCTS &#9776;</Link>
    </div>
  );
};

export default Topbar;
