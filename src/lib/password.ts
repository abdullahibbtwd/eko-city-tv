import { hash, verify, type Options } from "@node-rs/argon2";

/** Argon2id settings from the Foundation brief */
const argon2Options: Options = {
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
  outputLen: 32,
  algorithm: 2, // Argon2id
};

export async function hashPassword(password: string) {
  return hash(password, argon2Options);
}

export async function verifyPassword(data: { password: string; hash: string }) {
  return verify(data.hash, data.password, argon2Options);
}
