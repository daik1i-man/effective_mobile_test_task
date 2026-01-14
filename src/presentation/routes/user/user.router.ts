import { UserRepository } from "../../../application/repositories/user/user.repository";
import { adminOnlyGuard } from "../../../common/middleware/admin-only.middleware";
import { UserService } from "../../../application/services/user/user.service";
import { UserController } from "../../controllers/user/user.controller";
import { authGuard } from "../../../common/middleware/auth.middleware";
import { Router } from 'express';

const userRouter = Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRouter.get('/', authGuard, adminOnlyGuard, userController.findMany.bind(userController));
userRouter.get('/:user_id', authGuard, adminOnlyGuard, userController.findUnique.bind(userController));
userRouter.put('/:user_id/block', authGuard, adminOnlyGuard, userController.blockUser.bind(userController));
userRouter.put('/block/me', authGuard, userController.blockMe.bind(userController));

export { userRouter };