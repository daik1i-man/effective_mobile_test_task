import { AppError } from '../http/response/error.response';
import { Request, Response, NextFunction } from 'express';

export function adminOnlyGuard(req: Request | any, res: Response, next: NextFunction) {
    const user_role = req.user.role;

    if (user_role === 'user') throw new AppError('Access denied', 403);

    next();
}