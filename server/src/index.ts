import express from "express";
import cors from "cors";
import * as trpcExpress from "@trpc/server/adapters/express";
import dotenv from "dotenv";

import { appRouter } from "./routers/index";
import { createContext } from "./trpc/context";
// import { collectRoutes, generateDocsHtml } from "trpc-docs-generator";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// TODO: currently not working
// app.get("/docs", (req, res) => {
//   const routes = collectRoutes(appRouter);
//   const html = generateDocsHtml(routes, {
//     title: "My TODOs API Docs",
//   });
//   res.send(html);
// });

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// tRPC endpoint
app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
    onError: ({ error, path }) => {
      console.error(`❌ tRPC Error on '${path}':`, error.message);
    },
  }),
);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 tRPC endpoint: http://localhost:${PORT}/trpc`);
});

// Export type for frontend
export type { AppRouter } from "./routers/index.js";
