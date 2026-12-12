import { initBotId } from "botid/client/core";

// Vercel BotID (basic mode): attaches the BotID challenge headers to the
// consultation form request so the API route can verify it with checkBotId().
initBotId({
  protect: [{ path: "/api/contact", method: "POST" }],
});
