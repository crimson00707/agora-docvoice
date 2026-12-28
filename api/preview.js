// Bundle the .mts graph with Bun before Vercel traces the function.
import handler from '../server/dist/handler.js';
export default handler;
