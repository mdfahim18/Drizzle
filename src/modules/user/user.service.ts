import { date } from "drizzle-orm/cockroach-core";
import { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

export const getAllUser = () => {
  return userRepository.findAll();
};

export const getUserById = (id: number) => {
  return userRepository.findById(id);
};

export const createUser = async (payload: NewUser) => {
  const existing = await userRepository.findByEmail(payload.email);

  if (existing) {
    return { ok: false as const, error: "Email already in use" };
  }

  const user = await userRepository.create(payload);
  return { ok: true as const, date: user };
};
