import { UserSchema, UserCreateSchema, UserUpdateShcema, UserUniqueInputs } from "../../../schema/user/user.schema";

export interface IUserRepository {
  findMany(): Promise<UserSchema[]>;
  findUnique(UniqueInputs: UserUniqueInputs): Promise<UserSchema | null>;
  create(data: UserCreateSchema): Promise<UserSchema>;
  update(UniqueInputs: UserUniqueInputs, data: UserUpdateShcema): Promise<UserSchema>;
  delete(UniqueInputs: UserUniqueInputs): Promise<UserSchema>;
}