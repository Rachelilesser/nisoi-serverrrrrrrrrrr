import { Request, Response, NextFunction } from "express";
import { userService } from "../../Models_Service/User/userService";
import { validateRegistration } from "../../Middlewares/userValidation";
import { Router } from "express";
import  {authService} from "../../Utils/Authentication";
import { logger } from "../../Utils/Logger";


export const router = Router();

router.post('/register', validateRegistration, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { _id, name, email, password, role } = req.body;
        const newUser = await userService.createUser(_id, name, email, role, password);
        
        logger.info(`User created successfully: ${newUser._id}`);
        res.status(201).json({
            message: "User created successfully",
            user: { _id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } 
        });
    } catch (err) {
        next(err);
    }
});

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id, password } = req.body;
        const user = await userService.loginUser(id, password);
        const token = authService.generateToken(user._id, user.role);

        logger.info(`User connected: ${user.name}`);
        res.json({
            message: "Login successful",
            token
        });
    } catch (err) {
        logger.error(`Login fail: ${(err as any).message}`);
        next(err);
    }
});

export default router;