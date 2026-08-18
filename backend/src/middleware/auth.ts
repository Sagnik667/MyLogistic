import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'mylogistics_hackathon_super_secret_jwt_key_2026';

export interface UserPayload {
  id: number;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANUFACTURER' | 'WAREHOUSE' | 'TRANSPORTER' | 'CUSTOMER';
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Authentication required. No token provided.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid or expired token.' });
    return;
  }
}

/**
 * RBAC Middleware: Verifies user role against allowed roles
 */
export function authorizeRoles(...allowedRoles: Array<'ADMIN' | 'MANUFACTURER' | 'WAREHOUSE' | 'TRANSPORTER' | 'CUSTOMER'>) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        error: `Access Denied. Role '${req.user.role}' is not authorized for this resource.`,
      });
      return;
    }

    next();
  };
}
