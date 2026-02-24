/* eslint-disable prettier/prettier */
export interface userPayload {
  userId: string | number;
  email: string;
}
export interface IJwtPayload {
  userId: number;
  email: string;
  role: string;
}
export interface IjwtRequest {
  user: {
    userId: string | number;
    email: string;
    role: string;
  };
}
