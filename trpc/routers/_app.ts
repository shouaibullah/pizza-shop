import { z } from 'zod';
import { createTRPCRouter } from '../init';
import { pizzaRouter } from './pizza';
export const appRouter = createTRPCRouter({
  pizza: pizzaRouter

});
// export type definition of API
export type AppRouter = typeof appRouter;