import { serve } from "https://deno.land/std@0.203.0/http/server.ts";

serve((_req) => {
  if (Math.random() < 0.3) {
    return new Response("unhealthy", { status: 500 });
  }
  return new Response("healthy");
}, { port: 8001 });

console.log("Deno service running on port 8001");
