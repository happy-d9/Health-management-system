// const jwt = require('jsonwebtoken');
// const User = require('../model/user'); 

// module.exports = async (req, res, next) => {
  
//   const token = req.header('Authorization')?.replace('Bearer ', '') || req.query.token;

//   if (!token) {
//     return res.status(401).json({ msg: 'No token, authorization denied' });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = await User.findById(decoded.id).select('-password'); 

//     if (!req.user) {
//       return res.status(401).json({ msg: 'User not found' });
//     }

//     next();
//   } catch (err) {
//     console.error('JWT auth error:', err.message);
//     return res.status(401).json({ msg: 'Token is not valid' });
//   }
// };


// const jwt = require("jsonwebtoken");
// const User = require("../model/user");

// module.exports = async (req, res, next) => {
//   const authHeader = req.header("Authorization");

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token" });
//   }

//   try {
//     const token = authHeader.split(" ")[1];
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = await User.findById(decoded.id);
//     if (!req.user) return res.status(401).json({ message: "User not found" });

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Token invalid" });
//   }
// };

const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token" });
  }
  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.id,
      role: decoded.role
    };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};
