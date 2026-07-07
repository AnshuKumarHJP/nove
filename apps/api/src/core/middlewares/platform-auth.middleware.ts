import { Request, Response, NextFunction } from 'express';

declare global {
  namespace Express {
    interface Request {
      platformAdmin?: any; // To be typed properly later
    }
  }
}

export const platformAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // TODO: Actual JWT verification
  // 1. Extract token from Authorization header
  // 2. Verify token signature
  // 3. Verify aud === "nova-platform-console"
  
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Mock implementation for scaffold:
  const token = authHeader.split(' ')[1];
  
  // In a real app, if the audience is wrong, reject:
  // if (decoded.aud !== "nova-platform-console") throw new Error();

  req.platformAdmin = { id: token }; // MOCK
  
  next();
};
