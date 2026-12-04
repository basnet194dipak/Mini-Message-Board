const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


function getMessages()
{
  return messages
}

function addMessages(messageText, messageUser)
{
  messages.push({ text: messageText, user: messageUser, added: new Date() });
}
export {getMessages, addMessages};