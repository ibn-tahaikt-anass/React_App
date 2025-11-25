import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Import routing components
import Home from '../Pages/Home'; // Import pages
import Products from '../Pages/Products';
import Contact from '../Pages/Contact';
import Error404 from '../Pages/Error404';

const Router = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} /> {/* Default route */}
      <Route path="/home" element={<Home />} /> {/* /home route */}
      <Route path="/products" element={<Products />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Error404 />} /> {/* Catch-all route for 404 */}
    </Routes>

    </>
  );
};

export default Router;