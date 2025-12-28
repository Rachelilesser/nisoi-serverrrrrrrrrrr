
import mongoose, { Schema } from "mongoose";



const userSchema = new Schema({
    _id: { type: String, required: true, unique: true, alias: 'userID' },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ['Teacher', 'Student'] },

},
    {
      
        toJSON: {
            virtuals: false,
            versionKey: false,
        }
    }



)


export const User = mongoose.model('User', userSchema);

