export async function onRequestGet({ env }) {
  const count = parseInt((await env.RESUME_KV.get("visitor_count")) || "0", 10);
  return Response.json({ count });
}

export async function onRequestPost({ env }) {
  const current = parseInt((await env.RESUME_KV.get("visitor_count")) || "0", 10);
  const updated = current + 1;
  await env.RESUME_KV.put("visitor_count", updated.toString());
  return Response.json({ count: updated });
}