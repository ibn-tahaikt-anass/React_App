import React from 'react';
import { useLocation } from 'react-router-dom'; // Import useLocation
import Navbar from './Components/Navbar'; // Import Navbar
import AppRouter from './Router/Router'; // Import the Router component
import './App.css';
import Footer from './Components/Footer';
import { Outlet } from "react-router-dom"
import MyAPP from './Components/MyApp';
import ComponentA from './Components/ComponentA';


function App() {
  const location = useLocation(); // Get the current location

  // Define valid paths where the Navbar should be displayed
  const validPaths = ['/', '/home', '/products', '/contact'];

        
// {validPaths.includes(location.pathname) && <Navbar />} {/* Conditionally render Navbar */}
// <div style={{ padding: '1rem' }}>
// <AppRouter /> {/* Render all routes from Router.jsx */}
// </div>

// {validPaths.includes(location.pathname) && <Footer />}


  return (
    <>



      <ComponentA /> 
      
    </>
  );
}

export default App;