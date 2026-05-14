
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: Bearer <token>

  if (!token) {
    res.status(401).json({ message: "Token manquant" });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET || "secretKey";
    const decoded = jwt.verify(token, secret);
    (req as any).user = decoded; // On attache les infos du token à la requête
    next();
  } catch (error) {
    res.status(403).json({ message: "Token invalide ou expiré" });
  }
}
