module.exports = function (...allowedRoles) {
  return function (req, res, next) {
    const role = req.headers["x-role"];
    if (!role) return res.status(403).json({ error: "Role required" });
    if (!allowedRoles.includes(role))
      return res.status(403).json({ error: "Access denied" });
    next();
  };
};
