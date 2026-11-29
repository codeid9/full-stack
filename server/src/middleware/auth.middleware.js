import jwt from "jsonwebtoken";

export default function protect(req, res, next) {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      // varify token
      const decode = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decode;

      next();
    } catch (error) {
      return res.status(401).json({ message: "Not Authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
}
