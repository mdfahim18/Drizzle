import { Router } from "express";
import * as userController from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserSchema } from "./user.validation";

export const userRoutes = Router();

userRoutes.post("/", validateRequest(createUserSchema), userController.createUser);
userRoutes.get("/", userController.getAllUsers);
userRoutes.get("/:id", userController.getUserById);
userRoutes.patch("/:id", userController.updateUser);
userRoutes.delete("/:id", userController.deleteUser);
