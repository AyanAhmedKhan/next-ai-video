import mongoose from 'mongoose';
import { model, models, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser{
    email: string;
    password: string;
    _id?: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
//<User> models/user.ts
// Define the user schema
const userSchema = new Schema<IUser>({
    email: {type: String,required: true, unique: true},
    password: {type: String, required: true},
}, {
    timestamps: true,
});

// Hash the password before saving the user [pre-save hook]
userSchema.pre('save', async function(next){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 10)//10 rounds of hashing
    }
    next();
});

const User = models?.User || model<IUser>('User', userSchema);// agar pehle se model bana hua hai toh use use karo, nahi toh naya banao

export default User;
