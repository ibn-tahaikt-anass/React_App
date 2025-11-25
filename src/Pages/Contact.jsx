import React, { useState, useRef, useEffect } from 'react';
import Modal from 'react-modal';

// Set the root element for the modal
Modal.setAppElement('#root');

const Contact = () => {
  const [formData, setFormData] = useState({
    subject: '',
    email: '',
    message: '',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const subjectInputRef = useRef(null);

  // Replace with your actual API URL
  const API_BASE_URL = 'http://localhost:5049/api'; // Update the port number

  // Focus on the Subject input when the component is rendered
  useEffect(() => {
    if (subjectInputRef.current) {
      subjectInputRef.current.focus();
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/Contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();
      console.log('Contact saved:', data);

      setIsModalOpen(true); // Open success modal
      setFormData({ subject: '', email: '', message: '' }); // Reset form
      
      if (subjectInputRef.current) {
        subjectInputRef.current.focus(); // Refocus on the Subject input after submission
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Contact Us</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <div style={styles.error}>{error}</div>}
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Subject:</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            ref={subjectInputRef}
            style={styles.input}
            disabled={isLoading}
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
            disabled={isLoading}
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            style={styles.textarea}
            disabled={isLoading}
          />
        </div>
        
        <button 
          type="submit" 
          style={{
            ...styles.button,
            opacity: isLoading ? 0.6 : 1,
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>

      {/* Success Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        style={{
          content: {
            width: '90%',
            maxWidth: '400px',
            margin: 'auto',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          },
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          },
        }}
      >
        <h2 style={styles.modalHeading}>Success!</h2>
        <p style={styles.modalText}>Your message has been sent successfully.</p>
        <button onClick={() => setIsModalOpen(false)} style={styles.modalButton}>
          Close
        </button>
      </Modal>
    </div>
  );
};

// Styles
const styles = {
  container: {
    padding: '1rem',
    maxWidth: '600px',
    margin: 'auto',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '1.5rem',
    fontSize: '2rem',
    color: '#333',
  },
  form: {
    padding: '1rem',
    border: '1px solid #ccc',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
  },
  formGroup: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem',
  },
  textarea: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem',
    minHeight: '100px',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#007BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  error: {
    padding: '0.75rem',
    marginBottom: '1rem',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb',
    borderRadius: '5px',
    fontSize: '0.9rem',
  },
  modalHeading: {
    color: '#28a745',
    marginBottom: '1rem',
    fontSize: '1.5rem',
  },
  modalText: {
    fontSize: '1rem',
    color: '#555',
  },
  modalButton: {
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007BFF',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default Contact;