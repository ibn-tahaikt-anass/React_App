import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

function Navbar() {
    const styles = {
        navbar: {
          backgroundColor: '#333',
          padding: '1rem',
        },
        navList: {
          listStyle: 'none',
          display: 'flex',
          justifyContent: 'space-around',
          margin: 0,
          padding: 0,
        },
        navItem: {
          margin: '0 1rem',
        },
        navLink: {
          color: '#fff',
          textDecoration: 'none',
          fontSize: '1.2rem',
        },
      };
  
    return (
      <>
    <nav style={styles.navbar}>
      <ul style={styles.navList}>
        <li style={styles.navItem}><Link to="/home" style={styles.navLink}>Home</Link></li>
        <li style={styles.navItem}><Link to="/products" style={styles.navLink}>Products</Link></li>
        <li style={styles.navItem}><Link to="/contact" style={styles.navLink}>Contact</Link></li>
      </ul>
    </nav>
    
    </>
  );
};

export default Navbar;