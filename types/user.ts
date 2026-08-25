export type UserRole = "volunteer" | "ngo" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location?: string;
  createdAt: unknown;
  updatedAt: unknown;
}