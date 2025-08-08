// server.js
const express = require("express");
const path = require("path");
const http = require("http");
const socketio = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketio(server);

// View engine (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files (public folder)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("index"); // Make sure views/index.ejs exists
});

// Socket.io connection
io.on("connection", (socket) => {
  console.log("New connection:", socket.id);

  socket.on("send-location", (data) => {
    // Broadcast to everyone (including sender)
    io.emit("received-location", { id: socket.id, ...data });
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
    // Optionally inform clients that this socket left
    io.emit("client-disconnected", { id: socket.id });
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
