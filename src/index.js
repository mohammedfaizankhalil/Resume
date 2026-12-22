export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/visits") {
      if (request.method === "POST") {
        const current = parseInt((await env.RESUME_KV.get("visitor_count")) || "0", 10);
        const updated = current + 1;
        await env.RESUME_KV.put("visitor_count", updated.toString());
        return Response.json({ count: updated });
      }
      const count = parseInt((await env.RESUME_KV.get("visitor_count")) || "0", 10);
      return Response.json({ count });
    }

    // Serve static files from /public
    return env.ASSETS.fetch(request);
  },
};