import { Request, Response, NextFunction } from "express";
import { logger } from "../Utils/Logger";


export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    const status = err.status || 500;
    const message = err.message || "Internal server error";
    
    logger.error(`[${status}] ${message}`);
    res.status(status).json({ error: message });
}