import React from "react";
import "../disign/LoginDisign.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("login submitted");
  };

  return (
    <div className="login">
      <div className="nav-buttons-top">
        <Link className="nav-button-top" to="/home">Home</Link>
        <Link className="nav-button-top" to="/about">About</Link>
        <Link className="nav-button-top" to="/contact">Contact</Link>
        <Link className="nav-button-top" to="/login">Login</Link>
      </div>
      <h2 className="title">Login</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label className="form-group">
          <span className="label-text">Username</span>
          <input name="username" type="text" placeholder="Enter username" />
        </label>

        <label className="form-group">
          <span className="label-text">Password</span>
          <input name="password" type="password" placeholder="Enter password" />
        </label>

        <button type="submit">Login</button>
      </form>

      <span className="register-link-text">Don't have an account? <Link className="register-link" to="/register">Register</Link></span>
    </div>
  );
};

export default Login;
