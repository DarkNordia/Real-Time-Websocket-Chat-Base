const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 3000 });

const clients = [];

wss.on("connection", (ws) => {
  console.log("User connected");

  clients.push(ws);

  ws.on("message", (message) => {
    console.log("Message:", message.toString());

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

console.log("Server running on ws://localhost:3000");