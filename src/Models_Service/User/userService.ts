import { User } from "./userModel";

export class UserService {
    async createUser(
        Id: string,
        name: string,
        email: string,
        role: 'Teacher' | 'Student',
        password: string
    ) {
        const newUser = new User({
            _id: Id,
            name,
            email,
            password,
            role,
        });

        return await newUser.save();
    }

    async loginUser(id: string, password: string) {
        const user = await User.findById(id);
        if (!user) {
            const error = new Error("User does not exist");
            (error as any).status = 401;
            throw error;
        }
        if (user.password !== password) {
            const error = new Error("Invalid password");
            (error as any).status = 401;
            throw error;
        }

        return user;
    }
}
export const userService = new UserService();

