import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { sendResponse } from "@/utils/sendResponse";

export const validateRequest = (schema: z.ZodType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log("Before safeParseAsync");
    const result = await schema.safeParseAsync(req.body);

    if (!result.success) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: result.error.issues[0]?.message ?? "Validation failed",
        error: z.flattenError(result.error),
      });
    }

    req.body = result.data;
    console.log("After req.body = result.data");
    next();
  };
};
