# Realtime WebSocket Chat

A simple realtime chat application built with raw WebSockets and Node.js.

This project uses:
- Raw WebSockets (`ws`)
- Node.js
- HTML/CSS/JavaScript
- No frameworks required

---

# Features

- Realtime messaging
- Multiple connected users
- Username support
- Enter-to-send
- Lightweight and fast
- Easy to modify
- Beginner-friendly

---

# Preview

```text
User1: hello
User2: hi
User3: whats up
```

---

# Requirements

Install:

- Node.js
- npm

Download Node.js here:

https://nodejs.org

---

# Installation

Clone the repository:

```bash
git clone YOUR_REPO_URL
```

Go into the project folder:

```bash
cd websocket-chat
```

Install dependencies:

```bash
npm install
```

---

# Running the Server

Start the WebSocket server:

```bash
node server.js
```

You should see:

```text
Server running on ws://localhost:3000
```

Leave this terminal open.

---

# Opening the Chat

Open:

```text
index.html
```

in your browser.

You can:
- open multiple tabs
- open multiple browser windows

Messages will update instantly between all clients.

---

# Project Structure

```text
websocket-chat/
│
├── server.js
├── index.html
├── package.json
├── package-lock.json
└── node_modules/
```

---

# How It Works

The browser creates a WebSocket connection:

```js
const socket = new WebSocket("ws://localhost:3000");
```

Messages are sent to the server:

```js
socket.send(message);
```

The server broadcasts messages to all connected users.

---

# Example Server Code

```js
const WebSocket = require("ws");

const PORT = process.env.PORT || 3000;

const wss = new WebSocket.Server({ port: PORT });

const clients = [];

wss.on("connection", (ws) => {
  console.log("User connected");

  clients.push(ws);

  ws.on("message", (message) => {
    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("User disconnected");
  });
});

console.log(`Server running on ws://localhost:${PORT}`);
```

---

# Hosting Online

## Frontend

You can host the frontend for free using:

- GitHub Pages

## Backend

You can host the WebSocket server using:

- Railway
- Render
- Fly.io

When hosting online, change:

```js
ws://localhost:3000
```

to:

```js
wss://YOUR_SERVER_URL
```

---

# Future Features

Ideas for upgrades:

- Chat rooms
- Online users list
- Emojis
- GIF support
- File uploads
- Typing indicators
- Themes
- Voice chat
- Electron desktop app
- User accounts
- Moderation/admin tools

---

# Building a Desktop App

You can convert this into a Windows `.exe` using:

- Electron
- electron-builder

This allows the chat app to run like:
- Discord
- Slack
- Telegram Desktop

---

# Troubleshooting

## `node` is not recognized

Reinstall Node.js and ensure:
- "Add to PATH" is enabled during installation.

---

## Port already in use

Change the port in `server.js`:

```js
const PORT = 8080;
```

---

## Messages not appearing

Make sure:
- the server is running
- the browser is connected to the correct WebSocket URL

---

# License

MIT License

Feel free to modify and use this project.
