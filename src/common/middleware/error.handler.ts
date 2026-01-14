import { AppError } from "../http/response/error.response";
import { Request, Response, NextFunction } from "express";

export function errorHandler(
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            statusCode: err.statusCode,
            message: err.message,
        });
    }

    console.error(err);

    return res.status(500).json({
        success: false,
        statusCode: 500,
        message: err.message || "Internal Server Error",
    });
}