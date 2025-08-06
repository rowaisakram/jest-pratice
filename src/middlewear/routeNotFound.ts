import type { Request, Response, NextFunction } from "express";
import logging from "../config/logging";
export function routeNotFound(req: Request, res: Response, next: NextFunction) {
  const error = new Error("Route Not Found");
  logging.error(error);
  return res.status(404).json({ error: error.message });
}
