import { Router } from "express";
import * as userController from "./user.service";

export const userRoutes = Router();

userRoutes.post("/", userController.createUser);
userRoutes.get("/", userController.getAllUser);
userRoutes.get("/:id", userController.getUserById);
