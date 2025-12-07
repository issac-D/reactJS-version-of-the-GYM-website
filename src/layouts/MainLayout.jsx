import React from 'react';
import { Outlet } from 'react-router-dom'; // Placeholder for the child page
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const MainLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-grow-1">
        <Outlet /> 
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;