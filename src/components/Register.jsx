import React from "react";
import "../disign/RegisterDisign.css";
import { Link } from "react-router-dom";


const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("register submitted");
  };

  return (
    <div className="register">
      <div className="nav-buttons-top">
        <Link className="nav-button-top" to="/home">Home</Link>
        <Link className="nav-button-top" to="/about">About</Link>
        <Link className="nav-button-top" to="/contact">Contact</Link>
        <Link className="nav-button-top" to="/login">Login</Link>
      </div>
      <h2 className="title">Register</h2>

      <form className="register-form" onSubmit={handleSubmit}>
        <label className="form-group">
          <span className="label-text">First Name</span>
          <input name="firstName" type="text" placeholder="Enter first name" />
        </label>

        <label className="form-group">
          <span className="label-text">Middle Name</span>
          <input name="middleName" type="text" placeholder="Enter middle name" />
        </label>

        <label className="form-group">
          <span className="label-text">Last Name</span>
          <input name="lastName" type="text" placeholder="Enter last name" />
        </label>

        <label className="form-group">
          <span className="label-text">Suffix</span>
          <input name="suffix" type="text" placeholder="Enter suffix" />
        </label>

        <label className="form-group">
          <span className="label-text">Date of Birth</span>
          <input name="date" type="date" placeholder="Enter date of birth" />
        </label>

        <label className="form-group">
          <span className="label-text">Age</span>
          <input name="age" type="number" placeholder="Enter age" />
        </label>


        <label className="form-group">
          <span className="label-text">Username</span>
          <input name="username" type="text" placeholder="Enter username" />
        </label>

        <label className="form-group">
          <span className="label-text">Email</span>
          <input name="email" type="email" placeholder="Enter email" />
        </label>

        <label className="form-group">
          <span className="label-text">Password</span>
          <input name="password" type="password" placeholder="Enter password" />
        </label>

        <label className="form-group">
          <span className="label-text">Confirm Password</span>
          <input name="confirmPassword" type="password" placeholder="Confirm password" />
        </label>

        <label className="form-group">
          <span className="label-text">Address</span>
          <input name="address" type="text" placeholder="Enter Address" />
        </label>
        

        <button type="submit">Register</button>
      </form>

      <span className="login-link-text">Already have an account? <Link className="login-link" to="/login">Login</Link></span>
    </div>
  );
};

export default Register;