import { SuccessResponse } from "../../../common/http/response/success.response";
import { UserService } from "../../../application/services/user/user.service";
import { Response, Request, NextFunction } from "express";

export class UserController {
    constructor(private userService: UserService) { }

    async findMany(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.findMany();

            res.status(200).json(SuccessResponse({ data: result }))
        } catch (error: any) {
            next(error);
        }
    }

    async findUnique(req: Request | any, res: Response, next: NextFunction) {
        try {
            const param = Number(req.params?.user_id);
            const result = await this.userService.findUnique({ id: param });

            res.status(200).json(SuccessResponse({ data: result }))
        } catch (error) {
            next(error);
        }
    }

    async blockUser(req: Request, res: Response, next: NextFunction) {
        try {
            const param = Number(req.params?.user_id);
            const result = await this.userService.blockUser(param);

            res.status(200).json(SuccessResponse({ data: result }))
        } catch (error) {
            next(error);
        }
    }

    async blockMe(req: Request | any, res: Response, next: NextFunction) {
        try {
            const param = Number(req.user.sub);
            const result = await this.userService.blockUser(param);

            res.status(200).json(SuccessResponse({ data: result }))
        } catch (error) {
            next(error);
        }
    }
}