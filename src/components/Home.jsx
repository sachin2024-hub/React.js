import React from "react";
import "../disign/HomeDisign.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <div className="nav-buttons-top">
        <Link className="nav-button-top" to="/home">Home</Link>
        <Link className="nav-button-top" to="/about">About</Link>
        <Link className="nav-button-top" to="/contact">Contact</Link>
        <Link className="nav-button-top" to="/login">Login</Link>
      </div>
      <h1 className="home-title">Welcome to Supermarket</h1>
      <p className="home-description">Your one-stop shop for all your needs</p>
    </div>
  );
};

export default Home;

