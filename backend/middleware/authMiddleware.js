import jwt from "jsonwebtoken";

export function requireAuth(request, response, next) {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return response.status(401).json({ message: "Authentication required" });
  }

  const token = authorization.slice(7);

  if (!token) {
    return response.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (!payload.userId) {
      return response.status(401).json({ message: "Invalid token" });
    }

    request.userId = payload.userId;
    return next();
  } catch {
    return response.status(401).json({ message: "Invalid or expired token" });
  }
}
