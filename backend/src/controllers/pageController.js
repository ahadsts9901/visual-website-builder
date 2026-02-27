import Page from "../models/Page.js";

export const savePage = async (req, res) => {
  const page = new Page(req.body);
  await page.save();
  res.json({ message: "Saved" });
};
