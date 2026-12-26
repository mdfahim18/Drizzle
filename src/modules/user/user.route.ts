import { Router } from "express";
import * as userController from "./user.controller";

export const userRoutes = Router();

userRoutes.post("/", userController.createUser);
userRoutes.get("/", userController.getAllUsers);
userRoutes.get("/:id", userController.getUserById);
userRoutes.patch("/:id", userController.updateUser);
userRoutes.delete("/:id", userController.deleteUser);
