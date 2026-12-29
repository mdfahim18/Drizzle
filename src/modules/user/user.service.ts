import { date } from "drizzle-orm/cockroach-core";
import { NewUser } from "@/db/schema/users";
import * as userRepository from "@/modules/user/user.repository";
import {
  createUserInputType,
  updateUserInputType,
} from "@/modules/user/user.validation";

export const getAllUser = () => {
  return userRepository.findAll();
};

export const getUserById = (id: number) => {
  return userRepository.findById(id);
};

export const createUser = async (payload: createUserInputType) => {
  const existing = await userRepository.findByEmail(payload.email);

  if (existing) {
    return { ok: false as const, error: "Email already in use" };
  }

  const user = await userRepository.create(payload);
  return { ok: true as const, date: user };
};

export const updateUser = async (id: number, payload: updateUserInputType) => {
  const existing = await userRepository.findById(id);

  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "User not found",
    };
  }

  if (payload.email !== undefined) {
    const emailOwner = await userRepository.findByEmail(payload.email);

    if (emailOwner && emailOwner.id !== id) {
      return {
        ok: false as const,
        reason: "EMAIL_TAKEN",
        error: "Email already in use",
      };
    }
  }

  const update = await userRepository.update(id, payload);
  if (!update) {
    return { ok: false as const, reason: "NOT_FOUND", error: "User not found" };
  }

  return { ok: true as const, data: update };
};

export const deleteUser = (id: number) => {
  return userRepository.remove(id);
};
