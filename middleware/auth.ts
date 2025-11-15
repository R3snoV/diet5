/**
 * Authentication Middleware
 * Verifies JWT token and attaches user to request
 */
import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken, extractToken } from '@/lib/auth';
import User from '@/models/User';

export interface AuthRequest extends NextApiRequest {
  user?: {
    _id: string;
    email: string;
  };
}

/**
 * Authentication middleware
 * Verifies JWT token and attaches user to request
 */
export default async function authMiddleware(
  req: AuthRequest,
  res: NextApiResponse,
  next: () => void
) {
  try {
    const token = extractToken(req.headers.authorization);

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const payload = verifyToken(token);

    if (!payload) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Fetch user from database
    const user = await User.findById(payload.userId).select('-password');

    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = {
      _id: user._id.toString(),
      email: user.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
}

/**
 * Wrapper function to use auth middleware in API routes
 */
export function withAuth(
  handler: (req: AuthRequest, res: NextApiResponse) => Promise<void> | void
) {
  return async (req: AuthRequest, res: NextApiResponse): Promise<void> => {
    try {
      const token = extractToken(req.headers.authorization);

      if (!token) {
        res.status(401).json({ error: 'No token provided' });
        return;
      }

      const payload = verifyToken(token);

      if (!payload) {
        res.status(401).json({ error: 'Invalid token' });
        return;
      }

      const user = await User.findById(payload.userId).select('-password');

      if (!user) {
        res.status(401).json({ error: 'User not found' });
        return;
      }

      req.user = {
        _id: user._id.toString(),
        email: user.email,
      };

      await handler(req, res);
    } catch (error) {
      res.status(401).json({ error: 'Authentication failed' });
    }
  };
}

