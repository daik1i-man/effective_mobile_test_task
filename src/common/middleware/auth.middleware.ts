import { JwtService } from '../../infrastructure/libraries/jwt/jwt.service';
import { AppError } from '../http/response/error.response';
import { Request, Response, NextFunction } from 'express';

const jwt = new JwtService();

export function authGuard(req: Request | any, res: Response, next: NextFunction) {
    const header = req.headers.authorization;

    if (!header) throw new AppError('Unauthorized', 401);

    const token = header.split(' ')[1];

    try {
        const payload = jwt.validate(token);
        req.user = payload;
        next();
    } catch {
        throw new AppError('Unauthorized', 401);
    }
}