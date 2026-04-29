import { initTRPC } from '@trpc/server';
import { z } from 'zod'; // Zod validation ke liye

const t = initTRPC.create();

export const appRouter = t.router({
  // 1. Simple Query
  getWelcomeMessage: t.procedure.query(() => {
    return "Welcome Intern! tRPC is fully integrated. 🚀";
  }),

  // 2. Query with Input (Zod validation)
  getInternStatus: t.procedure
    .input(z.object({ name: z.string() }))
    .query(({ input }) => {
      return {
        message: `Hello ${input.name}, your tRPC connection is secure.`,
        status: "Active",
        tasksCompleted: 5,
      };
    }),
});

export type AppRouter = typeof appRouter;