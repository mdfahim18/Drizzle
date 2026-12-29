import { Router } from "express";
import * as userController from "@/modules/user/user.controller";
import { validateRequest } from "@/middlewares/validateRequest";
import {
  createUserSchema,
  updateUserSchema,
} from "@/modules/user/user.validation";

export const userRoutes = Router();

userRoutes.post(
  "/",
  validateRequest(createUserSchema),
  userController.createUser
);
userRoutes.get("/", userController.getAllUsers);
userRoutes.get("/:id", userController.getUserById);
userRoutes.patch(
  "/:id",
  validateRequest(updateUserSchema),
  userController.updateUser
);
userRoutes.delete("/:id", userController.deleteUser);
