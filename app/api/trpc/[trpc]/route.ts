import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@/trpc/routers/_app';
import { createTRPCContext } from '@/trpc/init';

const handler = (req: Request) => {
  return fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    createContext: async () => {
      // For now, create a minimal context without user authentication
      // In a real app, you would properly extract the NextRequest from the Request
      return {
        userId: null,
        req: null,
      };
    },
  });
};

export { handler as GET, handler as POST };