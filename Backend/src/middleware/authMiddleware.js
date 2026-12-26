import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "harboraid_dev_jwt_secret_change_in_production";

/**
 * Generates a signed JWT token containing user id, name, and email.
 */
export function signToken(user) {
  return jwt.sign(
    {
      id: String(user._id),
      name: user.name,
      email: user.email
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

/**
 * Express middleware verifying Bearer JWT tokens on protected routes.
 */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please sign in to continue."
    });
  }

  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Your session expired or is invalid. Please sign in again."
    });
  }
}
