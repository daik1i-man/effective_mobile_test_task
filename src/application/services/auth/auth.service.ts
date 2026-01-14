import { JwtService } from '../../../infrastructure/libraries/jwt/jwt.service';
import { RegisterDto, LoginDto } from '../../../core/dtos/auth/auth.dto';
import { AppError } from '../../../common/http/response/error.response';
import { Role } from '../../../core/schema/role/role.schema';
import { UserService } from '../user/user.service';

export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
    ) { }

    private tokenGeneration(payload: string | object) {
        const token = this.jwtService.sign(payload);

        return {
            access_token: token,
            type: 'Bearer',
            expires: 900
        };
    };

    async register(body: RegisterDto, role: string) {
        let user_role: Role;

        switch (role) {
            case 'admin':
                user_role = 'admin';
                break;
            case 'user':
                user_role = 'user';
                break;
            default:
                throw new AppError('Invalid role', 400);
        }

        const user = await this.userService.create({ ...body, role: user_role, status: 'active' });
        const payload = { sub: user.id, role: role };
        const token = this.tokenGeneration(payload);

        return token;
    }

    async login(body: LoginDto) {
        const user = await this.userService.validateWithPassword(body.email, body.password);
        const payload = { sub: user.id, role: user.role };
        const token = this.tokenGeneration(payload);

        return token;
    }

    async me(id: number) {
        return await this.userService.findUnique({ id });
    }
}