import React from "react";
import "../disign/AboutDisign.css";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about">
      <div className="nav-buttons-top">
        <Link className="nav-button-top" to="/home">Home</Link>
        <Link className="nav-button-top" to="/about">About</Link>
        <Link className="nav-button-top" to="/contact">Contact</Link>
        <Link className="nav-button-top" to="/login">Login</Link>
      </div>
      <h1 className="about-title">About Us</h1>
      <p className="about-description">Learn more about our supermarket and services</p>
    </div>
  );
};

export default About;

