const express = require("express");
const path = require("path");
const http = require("http");
const formatMessage = require("./utils/messages");
const { userJoin, getCurrentUser, userLeave,getRoomUsers } = require("./utils/users");
require("dotenv").config();
const app = express();
const port = process.env.PORT || 4000;
const server = http.createServer(app);
const BootName = "Bot";
const connectDB = require("./dataBase/db");
const messageModel = require("./models/message.model");


var io = require("socket.io")(server);

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

// Socket.io connection
io.on("connection", (socket) => {
  socket.on("joinRoom", async ({ username, room }) => {
    const user = userJoin(socket.id, username, room);
    socket.join(user.room);
   const messages = await messageModel.find({ room: user.room }).sort({ time: 1 });
   socket.emit("roomMessages", messages);
    // Send a welcome message to the client
    socket.emit("message", formatMessage(BootName, "Welcome to the chat!"));

    // Broadcast to other users that a new user has joined
    socket.broadcast
      .to(user.room)
      .emit(
        "message",
        formatMessage(BootName, `${user.username} has joined the chat`)
      );

    // Send users and room info
    io.to(user.room).emit("roomUsers", {
      room: user.room,
      users: getRoomUsers(user.room),
    });

  });

  // Handle incoming messages
  socket.on("chatMessage", async (msg) => {
    const user = getCurrentUser(socket.id);
    if (!user) return;
    // Save message to database
  const message = await messageModel.create({
    username: user.username,
    room: user.room,
    text: msg,
  });
    io.to(user.room).emit("message", formatMessage(message.username, message.text));
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    const user = userLeave(socket.id);
    if (user) {
      io.to(user.room).emit(
        "message",
        formatMessage(BootName, `${user.username} has left the chat`)
      );
    }
  });
});
app.get("/", (req, res) => res.send("Hello World!"));
server.listen(port, () =>
  console.log(`Example app listening on port ${port}!`)
);
// Connect to the database
connectDB();

