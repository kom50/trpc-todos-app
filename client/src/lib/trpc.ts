import { AppRouter } from "./../../../server/src/routers/index";
import { createTRPCReact } from "@trpc/react-query";
import { httpBatchLink } from "@trpc/client";

/**
 * tRPC React client
 * Provides type-safe hooks for API calls
 */
export const trpc = createTRPCReact<AppRouter>();

/**
 * Create tRPC client with configuration
 */
export function createTRPCClient() {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url: (import.meta as any).env.VITE_API_URL || "http://localhost:4000/trpc",
        // Include credentials for cookies/auth
        fetch(url, options) {
          return fetch(url, {
            ...options,
            credentials: "include",
          });
        },
      }),
    ],
  });
}
