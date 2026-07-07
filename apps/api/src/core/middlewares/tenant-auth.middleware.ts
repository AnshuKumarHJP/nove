import { Request, Response, NextFunction } from 'express';

// Extend Express Request interface to include tenant info
declare global {
  namespace Express {
    interface Request {
      organizationId?: string;
      tenantUser?: any; // To be typed properly later
    }
  }
}

export const tenantAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // TODO: Actual JWT verification
  // 1. Extract token from Authorization header
  // 2. Verify token signature
  // 3. Verify aud === "nova-tenant-app"
  // 4. Extract organizationId from token claims
  
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Mock implementation for scaffold:
  // We assume the token IS the organizationId for now
  const token = authHeader.split(' ')[1];
  
  // In a real app, if the audience is wrong, reject:
  // if (decoded.aud !== "nova-tenant-app") throw new Error();

  req.organizationId = token; // MOCK
  
  next();
};
