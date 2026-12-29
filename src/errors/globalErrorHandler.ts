import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (
  _err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  res.status(500).json({ message: "Internal server error" });
};
