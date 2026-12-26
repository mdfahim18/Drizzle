import { Request, Response } from "express";
import * as userService from "./user.service";

export const createUser = async (req: Request, res: Response) => {
  const result = await userService.createUser(req.body);

  if (!result.ok) {
    res.status(409).json({ success: false, message: result.error });
    return;
  }

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: result,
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
