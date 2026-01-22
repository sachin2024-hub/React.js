import React from "react";
import "../disign/ContactDisign.css";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="contact">
      <div className="nav-buttons-top">
        <Link className="nav-button-top" to="/home">Home</Link>
        <Link className="nav-button-top" to="/about">About</Link>
        <Link className="nav-button-top" to="/contact">Contact</Link>
        <Link className="nav-button-top" to="/login">Login</Link>
      </div>
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-description">Get in touch with us for any inquiries</p>
    </div>
  );
};

export default Contact;

