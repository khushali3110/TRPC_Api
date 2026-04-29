import { createTRPCReact } from '@trpc/react-query';
import type { AppRouter } from '../../../Backend/src/router.ts';

export const trpc = createTRPCReact<AppRouter>();