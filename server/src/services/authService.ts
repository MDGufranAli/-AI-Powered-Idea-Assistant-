import jwt from 'jsonwebtoken';
import { User } from 'shared';

// Generate JWT token
export const generateToken = (user: { id: string }): string => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }
  
  return jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );
};

// Verify and decode JWT token
export const verifyToken = (token: string): { id: string } => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as { id: string };
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

// Transform MongoDB user to response user (remove sensitive data)
export const formatUser = (user: any): User => {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name || '',
    createdAt: user.createdAt,
  };
};
