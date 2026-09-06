// =====================================
// FREEINCOM AUTH SERVICE
// Authentication Business Logic
// =====================================

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ------------------------------
// Hash Password
// ------------------------------
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// ------------------------------
// Compare Password
// ------------------------------
const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

// ------------------------------
// Generate JWT Token
// ------------------------------
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
};