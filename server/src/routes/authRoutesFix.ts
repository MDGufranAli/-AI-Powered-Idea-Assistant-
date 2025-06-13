import express, { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { z } from 'zod';
import User, { UserDocument } from '../models/userModel';
import { generateToken, formatUser } from '../services/authService';
import mongoose from 'mongoose';

const router = express.Router();

// Validation schema for login
const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

// Validation schema for registration
const registerSchema = loginSchema.extend({
  name: z.string().optional(),
});

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user & get token
 * @access  Public
 */
router.post('/login', asyncHandler(async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    
    // Find user by email
    const user = await User.findOne({ email }).select('+password') as UserDocument | null;
    
    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }
    
    // Generate JWT token and send response
    res.json({
      token: generateToken({ id: (user._id as mongoose.Types.ObjectId).toString() }),
      user: formatUser(user),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: error.errors[0].message });
      return;
    }
    throw error;
  }
}));

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', asyncHandler(async (req: Request, res: Response) => {
  try {
    const { email, password, name } = registerSchema.parse(req.body);
    
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }
    
    // Create new user
    const user = await User.create({
      email,
      password,
      name,
    }) as UserDocument;
    
    // Generate JWT token and send response
    if (user) {
      res.status(201).json({
        token: generateToken({ id: (user._id as mongoose.Types.ObjectId).toString() }),
        user: formatUser(user),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: error.errors[0].message });
      return;
    }
    throw error;
  }
}));

export default router;
