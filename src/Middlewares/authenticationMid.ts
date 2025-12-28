import {Request, Response, NextFunction} from 'express';
import {logger} from '../Utils/Logger';
import Authentication from '../Utils/Authentication';
import {User} from '../Models_Service/User/userModel';

const authService = new Authentication();

export function authenticatUser(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader?.split(" ")[1];
    if (!token) {
      const error = new Error("Missing token");
      (error as any).status = 401;//
      logger.error(error.message);
      return next(error);
    }
    try {
      const decoded = authService.verifyToken(token);
        (req as any).User = {_id: (decoded as any)._id, role: (decoded as any).role};
      logger.info(`User authenticated: ${(req as any).User}`);
      next();
    } catch (error) {
      const err = new Error("Invalid or expired token");
      (err as any).status = 401;
      logger.error(err.message);
      return next(err);
    }
  } catch (err) {
    next(err);
  }
}

export default authenticatUser; 