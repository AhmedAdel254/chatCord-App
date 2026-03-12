# Real-Time Chat Application

A simple real-time chat application where users can join chat rooms and communicate instantly.

## Features

- Join different chat rooms
- Real-time messaging
- Notifications when users join or leave
- Display active users in each room
- Load previous messages when joining a room
- Store messages in the database

## Tech Stack

- Node.js
- Express.js
- Socket.IO
- MongoDB
- HTML / CSS / JavaScript

## How It Works

1. A user enters a username and selects a room.
2. The user joins the room using Socket.IO.
3. Messages are sent and received in real time.
4. Messages are saved in MongoDB.
5. When a new user joins, previous messages are loaded from the database.
