export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/config") {
      const config = {
        contacts: {
          pavika: env.PAVIKA_PHONE || "",
          sahil: env.SAHIL_PHONE || ""
        },
        parents: {
          pavika: env.PAVIKA_PARENTS || "",
          sahil: env.SAHIL_PARENTS || ""
        }
      };

      return new Response(JSON.stringify(config), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
