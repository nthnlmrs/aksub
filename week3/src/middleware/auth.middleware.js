const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication failed. Token missing or invalid format." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

const authorize = (roles = []) => {
  if (typeof roles === "string") {
    roles = [roles];
  }

  return (req, res, next) => {
    // If permission array is "All", we don't need role check but the requirement in PDF says
    // "Permission All berarti semua user dapat mengakses resource API route, tidak perlu ada authorization"
    // So for "All", we just don't use this middleware or we can allow anyone.
    // If the endpoint is strictly public, we don't even add `authorize()`.
    // But if we use it, req.user must exist and role must be included.
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden. You do not have permission to access this resource." });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
