// src/trpc/server.ts
import 'server-only';
import { createCallerFactory } from './init';
import { appRouter } from './routers/_app';
import { getAuth } from '@clerk/nextjs/server';
import { makeQueryClient } from './query-client';
import type { NextRequest } from 'next/server';

let serverQueryClient: ReturnType<typeof makeQueryClient> | undefined;

export function getQueryClient() {
  if (typeof window === 'undefined') {
    if (!serverQueryClient) serverQueryClient = makeQueryClient();
    return serverQueryClient;
  }
  throw new Error('getQueryClient should only be used on the server');
}

/**
 * Create a server-side caller for the tRPC API
 */
const createContext = async () => {
  return {
    userId: null,
    req: null,
  };
};

export const trpc = createCallerFactory(appRouter)(createContext);

/**
 * Create a server-side caller with request context
 * Useful when you need the request object (e.g., for cookies)
 */
export const createTRPCServerClient = async (req: NextRequest) => {
  return createCallerFactory(appRouter)(async () => {
    const auth = getAuth(req);
    return {
      userId: auth.userId || null,
      req: req,
    };
  });
};
