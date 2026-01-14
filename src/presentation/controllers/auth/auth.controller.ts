import { SuccessResponse } from "../../../common/http/response/success.response";
import { AuthService } from "../../../application/services/auth/auth.service";
import { LoginDto, RegisterDto } from "../../../core/dtos/auth/auth.dto";
import { Response, Request, NextFunction } from "express";

export class AuthController {
    constructor(private authService: AuthService) { }

    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const body: RegisterDto = req.body;
            const param = req.params?.role as string;
            const result = await this.authService.register(body, param);

            res.status(200).json(SuccessResponse({ data: result }));
        } catch (error) {
            next(error);
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const body: LoginDto = req.body;
            const result = await this.authService.login(body);

            res.status(200).json(SuccessResponse({ data: result }));
        } catch (error) {
            next(error);
        }
    }

    async me(req: Request | any, res: Response, next: NextFunction) {
        try {
            const user_id = req.user?.sub;
            const result = await this.authService.me(Number(user_id));

            res.status(200).json(SuccessResponse({ data: result }));
        } catch (error) {
            next(error);
        }
    }
}