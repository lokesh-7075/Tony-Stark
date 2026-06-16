export const superAdminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "SUPER_ADMIN") {
    return res.status(403).json({ message: "Super Admin access only" });
  }

  next();
};

export const adminOrSuperAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role === "ADMIN" || req.user.role === "SUPER_ADMIN") {
    return next();
  }

  return res.status(403).json({ message: "Admin access only" });
};
