// src/security/validation.js

// Validate email
export function validateEmail(email) {
  if (!email) return "Email is required";
  if (!email.includes("@")) return "Invalid email format";
  return ""; // no error
}

// Validate password
export function validatePassword(password) {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  return ""; // no error
}
