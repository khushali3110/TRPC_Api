import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { appRouter } from './router.js'; 
import cors from 'cors';

const server = createHTTPServer({
  middleware: cors(), 
  router: appRouter,
});

server.listen(4000);
console.log("🚀 Server started on http://localhost:4000");