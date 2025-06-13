import mongoose, { Document } from 'mongoose';
import bcrypt from 'bcrypt';
import { User as IUser } from 'shared';

// Define the mongoose document type extending the shared interface
export interface UserDocument extends Omit<IUser, 'id'>, Document {
  password: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Define the schema
const userSchema = new mongoose.Schema<UserDocument>({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  name: {
    type: String,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false, // Don't return password in queries by default
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
   _id: mongoose.Types.ObjectId,
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  // Only hash the password if it's new or modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Method to compare password with hashed password
userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Create and export the model
const User = mongoose.model<UserDocument>('User', userSchema);
export default User;
