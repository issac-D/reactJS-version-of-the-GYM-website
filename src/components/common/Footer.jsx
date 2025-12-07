import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaDumbbell } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
      <div className="container text-center text-md-start">
        <div className="row">
          <div className="col-md-6 mb-4">
            <h3 className="fw-bold">
              <span className="text-info"><FaDumbbell className="me-2" />DBU</span>GYM
            </h3>
            <p className="text-secondary">Making the world stronger, one rep at a time.</p>
          </div>
          <div className="col-md-6 mb-4 text-center text-md-end">
            <div className="social-links">
              <a href="#" className="text-white me-3 fs-4"><FaFacebookF /></a>
              <a href="#" className="text-white me-3 fs-4"><FaInstagram /></a>
              <a href="#" className="text-white fs-4"><FaTwitter /></a>
            </div>
          </div>
        </div>
        <hr className="border-secondary" />
        <p className="text-center text-secondary small">&copy; {new Date().getFullYear()} FitLife Gym. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;