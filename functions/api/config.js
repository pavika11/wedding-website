export async function onRequestGet({ env }) {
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
      "Cache-Control": "public, max-age=300"
    }
  });
}
