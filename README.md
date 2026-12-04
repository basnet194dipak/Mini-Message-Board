# Mini Message Board

A small message board built with Express and EJS. Visitors can browse messages and add a new note with their name. The board includes responsive styling for the message list, posting form, and error page.

## Requirements

- Node.js 22.7 or newer
- npm

## Getting started

1. Install the project dependencies:

   ```sh
   npm install
   ```

2. Start the server:

   ```sh
   node app.js
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

The server uses port `3000` by default. To use a different port, set the `PORT` environment variable or add it to a `.env` file in the project root:

```env
PORT=3001
```

## Using the app

- Visit `/` to view the message board.
- Visit `/new` to open the form and post a message.
- A posted message includes the author's name, message text, and date and time it was added.

## Project structure

```text
controller/   Request handlers for viewing and posting messages
public/       Stylesheets for the board, form, and error page
routes/       Express route definitions
views/        EJS page templates
app.js        Express app configuration and server startup
db.js         In-memory message data and helper functions
```

## Data storage

Messages are stored in memory by the application. The board starts with sample messages, and messages posted while the server is running are not persisted; restarting the server resets the list.
