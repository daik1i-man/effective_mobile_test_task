import { UserRepository } from "../../../application/repositories/user/user.repository";
import { validateMiddleware } from "../../../common/middleware/validation.middleware";
import { JwtService } from '../../../infrastructure/libraries/jwt/jwt.service';
import { AuthService } from "../../../application/services/auth/auth.service";
import { UserService } from "../../../application/services/user/user.service";
import { RegisterDto, LoginDto } from "../../../core/dtos/auth/auth.dto";
import { AuthController } from "../../controllers/auth/auth.controller";
import { authGuard } from "../../../common/middleware/auth.middleware";
import { Router } from 'express';

const authRouter = Router();

const jwtService = new JwtService();
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const authService = new AuthService(userService, jwtService);
const authController = new AuthController(authService);

authRouter.post('/register/:role', validateMiddleware(RegisterDto), authController.register.bind(authController));
authRouter.post('/login', validateMiddleware(LoginDto), authController.login.bind(authController));
authRouter.get('/me', authGuard, authController.me.bind(authController));

export { authRouter };