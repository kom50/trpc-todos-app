import type { CreateExpressContextOptions } from '@trpc/server/adapters/express';
import { prisma } from '../lib/prisma.js';

/**
 * Creates context for each tRPC request
 * Add authentication, session data, etc. here
 */
export const createContext = ({ req, res }: CreateExpressContextOptions) => {
  // Future: Extract user from JWT token
  // const token = req.headers.authorization?.split(' ')[1];
  // const user = verifyToken(token);

  return {
    req,
    res,
    prisma,
    // user, // Add authenticated user here
  };
};

export type Context = Awaited<ReturnType<typeof createContext>>;
