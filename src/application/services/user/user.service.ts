import { UserCreateSchema, UserSchema, UserUniqueInputs } from '../../../core/schema/user/user.schema';
import { UserRepository } from '../../repositories/user/user.repository';
import { AppError } from '../../../common/http/response/error.response';
import * as bcrypt from 'bcrypt';

export class UserService {
    constructor(private userRepository: UserRepository) { }

    async findMany(): Promise<UserSchema[]> {
        return await this.userRepository.findMany();
    }

    async findUnique(UniqueInputs: UserUniqueInputs): Promise<UserSchema | null> {
        const user = await this.userRepository.findUnique(UniqueInputs);

        if (!user) {
            throw new AppError('User not found', 404);
        }

        return user;
    }

    async create(data: UserCreateSchema): Promise<UserSchema> {
        const user = await this.userRepository.findUnique({ email: data.email });

        if (user) {
            throw new AppError('Email already in use', 409);
        }

        const hashed = await bcrypt.hash(data.password, 12);
        return await this.userRepository.create({ ...data, password: hashed });
    }

    async validateWithPassword(email: string, password: string) {
        const user = await this.userRepository.findUnique({ email });

        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new AppError('Invalid credentials', 401);
        }

        return user;
    }

    async blockUser(user_id: number) {
        await this.findUnique({ id: user_id });

        return await this.userRepository.update({ id: user_id }, { status: 'blocked' });
    }
}