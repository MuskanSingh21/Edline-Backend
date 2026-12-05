import { UserFields } from '@/types/user.types';
import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema<UserFields>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
  },
  { versionKey: false, timestamps: true, },
);

export const UserModel: mongoose.Model<UserFields> = mongoose.model<UserFields>('User', userSchema);
