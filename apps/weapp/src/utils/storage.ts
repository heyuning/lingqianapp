import type { UserInfo } from "@/types";

export function getStoredUser() {
  return (uni.getStorageSync("user") as UserInfo | null) || null;
}

export function getStoredToken() {
  return (uni.getStorageSync("token") as string) || "";
}
