import { addMessages } from "../db.js";

async function NewMessageController(req, res) {
  const data = req.body;
  const name = data.name;
  const message = data.message;
  addMessages(message, name);
  res.redirect("/");
}

export { NewMessageController };
