import React, { useState } from 'react';
import '../FrontPage.css';
import { FaUser, FaEnvelope, FaMobileAlt, FaPaperPlane } from 'react-icons/fa';

const FrontPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}\nMobile No.: ${formData.mobile}`);
  };

  return (
    <div className="frontpage-container">
      <h1 className="title">Homepage</h1>
      <form className="user-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <FaUser className="icon" />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <FaMobileAlt className="icon" />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile No."
            value={formData.mobile}
            onChange={handleChange}
            required
            pattern="[0-9]{10}"
            title="Enter a 10-digit mobile number"
          />
        </div>
        <button type="submit" className="submit-btn">
          Submit <FaPaperPlane className="submit-icon" />
        </button>
      </form>
    </div>
  );
};

export default FrontPage;
