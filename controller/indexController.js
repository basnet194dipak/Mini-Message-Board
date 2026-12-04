import { getMessages } from "../db.js";

async function ViewIndex(req, res) {
  const messages = await getMessages();
  if (!messages) {
    res.render("error");
  }
  res.render("index", { message: messages });
}

export { ViewIndex };
