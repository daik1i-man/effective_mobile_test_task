import { UserSchema, UserCreateSchema, UserUniqueInputs, UserUpdateShcema } from "../../../core/schema/user/user.schema";
import { IUserRepository } from "../../../core/interfaces/repository/user/user.repository.interface";
import { prisma } from '../../../infrastructure/libraries/prisma/prisma.service';

export class UserRepository implements IUserRepository {
    async findMany(): Promise<UserSchema[]> {
        return await prisma.user.findMany({ where: { role: { not: 'admin' } } });
    }

    async findUnique(UniqueInputs: UserUniqueInputs): Promise<UserSchema | null> {
        return await prisma.user.findUnique({ where: UniqueInputs })
    }

    async create(data: UserCreateSchema): Promise<UserSchema> {
        return await prisma.user.create({ data });
    }

    async update(UniqueInputs: UserUniqueInputs, data: UserUpdateShcema): Promise<UserSchema> {
        return await prisma.user.update({ where: UniqueInputs, data });
    }

    async delete(UniqueInputs: UserUniqueInputs): Promise<UserSchema> {
        return await prisma.user.delete({ where: UniqueInputs });
    }
}