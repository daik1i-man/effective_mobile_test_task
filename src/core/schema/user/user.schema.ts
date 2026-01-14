import { Prisma, User } from "../../../../generated/prisma/client";

export type UserSchema = User;
export type UserUniqueInputs = Prisma.UserWhereUniqueInput;
export type UserCreateSchema = Prisma.UserCreateInput;
export type UserUpdateShcema = Prisma.UserUpdateInput;