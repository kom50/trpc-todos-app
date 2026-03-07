import { router } from '../trpc/trpc.js';
import { todoRouter } from './todo.router.js';

/**
 * Main App Router
 * Combines all sub-routers into the main application router
 */
export const appRouter = router({
  todo: todoRouter,
  
  // Add more routers here as your app grows:
  // user: userRouter,
  // auth: authRouter,
  // etc.
});

// Export type for frontend client
export type AppRouter = typeof appRouter;
