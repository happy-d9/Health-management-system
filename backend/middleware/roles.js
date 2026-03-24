// module.exports = function(allowedRoles = []) {
//   return (req, res, next) => {
//     if (!req.user) return res.status(401).json({ msg: 'No user in request' });
//     if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ msg: 'Forbidden: insufficient role' });
//     next();
//   };
// };

module.exports = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};
