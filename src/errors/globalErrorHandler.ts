import { NextFunction, Request, Response } from "express";

const getStatusCode = (err: unknown): number => {
  if (typeof err === "object" && err !== null) {
    const row =
      ("status" in err && typeof err.status === "number"
        ? err.status
        : undefined) ??
      ("statusCode" in err && typeof err.statusCode === "number"
        ? err.statusCode
        : undefined);

    if (row !== undefined && row >= 400 && row < 600) {
      return row;
    }
  }
  return 500;
};

export const globalErrorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) {
    next(err);
    return;
  }
  console.log(err instanceof Error ? err.stack : err);

  const statusCode = getStatusCode(err);
  const message =
    err instanceof Error && err.message ? err.message : "Internal server error";

  res.status(statusCode).json({ success: false, message });
  // res.status(500).json({ success: false, message: "Internal server error" });
};
