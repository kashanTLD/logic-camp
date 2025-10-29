import { Request, Response } from 'express';
import User from '../models/User';
import { hashPassword, comparePassword } from '../utils/passwordUtils';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../services/tokenService';
import { JwtPayload } from 'jsonwebtoken';

interface AuthRequest extends Request {
  user?: any;
}

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, name, role, department, designation } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ success: false, message: 'User already exists' });
      return;
    }

    const hashedPassword = await hashPassword(password);
    
    const user = new User({
      email,
      password: hashedPassword,
      name,
      role,
      department,
      designation
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: { user: user.toJSON() }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('Login attempt:', { email: req.body.email, hasPassword: !!req.body.password });
    const { email, password } = req.body;

    if (!email || !password) {
      console.log('Missing email or password');
      res.status(400).json({ success: false, message: 'Email and password are required' });
      return;
    }

    const user = await User.findOne({ email, is_active: true }).select('+password');
    console.log('User found:', !!user);
    if (!user) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const isMatch = await comparePassword(password, user.password);
    console.log('Password match:', isMatch);
    if (!isMatch) {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const userId = user._id?.toString() || '';
    const accessToken = generateAccessToken(userId, user.role);
    const refreshToken = generateRefreshToken(userId);

    console.log('Login successful for user:', user.email);
    res.json({
      user: user.toJSON(),
      accessToken,
      refreshToken
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  res.json({
    user: req.user.toJSON()
  });
};

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ success: false, message: 'Refresh token is required' });
      return;
    }

    // Verify the refresh token
    const decoded = verifyRefreshToken(refreshToken);
    
    // Type guard to ensure decoded is a JwtPayload with userId
    if (typeof decoded === 'string' || !decoded.userId) {
      res.status(401).json({ success: false, message: 'Invalid refresh token format' });
      return;
    }

    // Find the user
    const user = await User.findById((decoded as JwtPayload & { userId: string }).userId);
    
    if (!user || !user.is_active) {
      res.status(401).json({ success: false, message: 'Invalid refresh token' });
      return;
    }

    // Generate new access token and refresh token
    const newAccessToken = generateAccessToken(user._id?.toString() || '', user.role);
    const newRefreshToken = generateRefreshToken(user._id?.toString() || '');

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error: any) {
    console.error('Token refresh error:', error);
    res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
};
