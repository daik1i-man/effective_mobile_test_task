import { authRouter } from './auth/auth.router';
import { userRouter } from './user/user.router';
import { Router } from 'express';

const router = Router();

router.use('/auth', authRouter);
router.use('/user', userRouter);

export { router };