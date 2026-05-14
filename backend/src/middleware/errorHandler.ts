
import { Request, Response, NextFunction } from "express";
import logger  from "../logger";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error("Erreur interceptée", {
    message: err.message,
    stack: err.stack,
    route: req.originalUrl,
    method: req.method
  });

  res.status(500).json({
    message: "Une erreur est survenue, veuillez réessayer plus tard."
  });
};