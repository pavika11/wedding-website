export default function handler(req, res) {
  const config = {
    contacts: {
      pavika: process.env.PAVIKA_PHONE || "",
      sahil: process.env.SAHIL_PHONE || ""
    },
    parents: {
      pavika: process.env.PAVIKA_PARENTS || "",
      sahil: process.env.SAHIL_PARENTS || ""
    }
  };

  res.setHeader("Cache-Control", "public, max-age=300");
  res.status(200).json(config);
}
