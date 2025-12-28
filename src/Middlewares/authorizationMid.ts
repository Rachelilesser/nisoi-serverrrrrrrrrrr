import { Request, Response, NextFunction } from "express";
import {logger} from "../Utils/Logger"

export function authorizeUser(requiredRole: 'Teacher' | 'Student') {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
    
      if (!(req as any).user) { 
          const authError = new Error("Authentication required before authorization");
          (authError as any).status = 401;
          return next(authError);
      }
      
  
      const userRole = (req as any).user.role; 
      logger.debug(`Authorizing user with role: ${userRole}. Required role: ${requiredRole}`);

      if (userRole === requiredRole) {
        next();
      } else {
     
        const error = new Error(`User not authorized. Required role: ${requiredRole}`);
        (error as any).status = 403;
        logger.error(error.message);
        return next(error);
      }
    } catch (err) {
      next(err);
    }
  };
}