// src/trpc/init.ts
import { initTRPC, TRPCError } from '@trpc/server';
import { getAuth } from '@clerk/nextjs/server';
import SuperJSON from 'superjson';
import type { CreateNextContextOptions } from '@trpc/server/adapters/next';
import type { NextRequest } from 'next/server';

/**
 * 1. CONTEXT
 */
export const createTRPCContext = async (opts: { req: NextRequest }) => {
  // Convert NextRequest to Request for Clerk compatibility
  const clerkAuth = getAuth(opts.req);
  
  return {
    userId: clerkAuth.userId || null,
    req: opts.req,
  };
};

export const createTRPCContextOptional = async (opts?: { req?: NextRequest | null }) => {
  const clerkAuth = opts?.req ? getAuth(opts.req) : { userId: null };
  
  return {
    userId: clerkAuth.userId || null,
    req: opts?.req || null,
  };
};

type Context = Awaited<ReturnType<typeof createTRPCContextOptional>>;

/**
 * 2. INITIALIZATION
 */
const t = initTRPC.context<Context>().create({
  transformer: SuperJSON,
  errorFormatter({ shape }) {
    return shape;
  },
});

/**
 * 3. ROUTER & PROCEDURES
 */
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'Not authenticated',
    });
  }

  return next({
    ctx: {
      ...ctx,
      userId: ctx.userId, // userId is now non-nullable
    },
  });
});

// Optional: Admin procedure example
export const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  // Here you would add your admin validation logic
  // const user = await db.user.findUnique({ where: { id: ctx.userId } });
  // if (user?.role !== 'ADMIN') throw new TRPCError({ code: 'FORBIDDEN' });
  
  return next();
});
