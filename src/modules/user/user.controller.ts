import { Request, Response } from "express";
import * as userService from "./user.service";
import { z } from "zod";
import { createUserSchema } from "./user.validation";

export const createUser = async (req: Request, res: Response) => {
  const parsed = createUserSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message ?? "Validation failed",
      error: z.flattenError(parsed.error),
    });

    return;
  }
  const result = await userService.createUser(parsed.data);

  if (!result.ok) {
    res.status(409).json({ success: false, message: result.error });
    return;
  }

  res.status(201).json({
    success: true,
    message: "User created successfully",
    // data: result,
  });
};

export const getAllUsers = async (req: Request, res: Response) => {
  const users = await userService.getAllUser();
  res.status(200).json({
    success: true,
    message: "Users retrieved successfully",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = await userService.getUserById(id);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    data: user,
  });
};

export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await userService.updateUser(id, req.body);

  if (!result.ok) {
    const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;

    res.status(statusCode).json({ success: false, error: result.error });

    return;
  }

  return res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: result.data,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = await userService.deleteUser(id);

  if (!user) {
    res.status(404).json({ success: false, message: "User not found" });
    return;
  }

  res
    .status(200)
    .json({ success: true, message: "User deleted successfully", data: user });
};
