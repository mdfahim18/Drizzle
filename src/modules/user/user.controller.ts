import { Request, Response } from "express";
import * as userService from "@/modules/user/user.service";
import { sendResponse } from "@/utils/sendResponse";

export const createUser = async (req: Request, res: Response) => {
  console.log("Top of the createUser");

  const result = await userService.createUser(req.body);

  if (!result.ok) {
    return sendResponse(res, {
      statusCode: 409,
      success: false,
      message: result.error,
    });
  }

  return sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User created successfully",
    data: result,
  });
};

export const getAllUsers = async (req: Request, res: Response) => {
  const users = await userService.getAllUser();
  return sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users retrieved successfully",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = await userService.getUserById(id);

  if (!user) {
    return sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "User not found",
    });
  }

  return sendResponse(res, {
    statusCode: 200,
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

    return sendResponse(res, {
      statusCode,
      success: false,
      message: result.error,
      error: result.error,
    });
  }

  return sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User updated successfully",
    data: result.data,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = await userService.deleteUser(id);

  if (!user) {
    return sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "User not found",
    });
  }

  return sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User deleted successfully",
    data: user,
  });
};
