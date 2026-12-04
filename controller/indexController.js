import { getMessages } from "../db.js";

async function ViewIndex(req, res) {
  const messages = await getMessages();
    // const messages = false;
  if (!messages) {
    res.render("error");
  }
  res.render("index", { message: messages });
}

export { ViewIndex };
