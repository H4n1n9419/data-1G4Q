import handler from "./knowledge.js";

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    // Alamat lama dipertahankan supaya index.html tidak perlu diubah
    if (pathname === "/.netlify/functions/knowledge") return handler(req, env);
    return env.ASSETS.fetch(req);
  },
};
