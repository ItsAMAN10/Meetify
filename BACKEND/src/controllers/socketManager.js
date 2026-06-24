import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};
// NEW: A map to instantly find which room a socket belongs to
let socketToRoom = {}; 

export const connectToSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            allowedHeaders: ["*"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log("Socket connected:", socket.id);

        socket.on("join-call", (path) => {
            if (connections[path] === undefined) {
                connections[path] = [];
            }
            connections[path].push(socket.id);
            
            // Map the socket ID directly to the room path for instant lookups later
            socketToRoom[socket.id] = path;
            timeOnline[socket.id] = new Date();

            for (let a = 0; a < connections[path].length; a++) {
                io.to(connections[path][a]).emit("user-joined", socket.id, connections[path]);
            }

            if (messages[path] !== undefined) {
                for (let a = 0; a < messages[path].length; a++) {
                    io.to(socket.id).emit("chat-message", messages[path][a]['data'],
                        messages[path][a]['sender'], messages[path][a]['socket-id-sender']);
                }
            }
        });

        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
        });

        socket.on("chat-message", (data, sender) => {
            // O(1) Lookup: Instantly find the room without looping!
            const matchingRoom = socketToRoom[socket.id];

            if (matchingRoom) {
                if (messages[matchingRoom] === undefined) {
                    messages[matchingRoom] = [];
                }
                messages[matchingRoom].push({ "sender": sender, "data": data, "socket-id-sender": socket.id });
                console.log("Message in room", matchingRoom, ":", sender, data);

                connections[matchingRoom].forEach((elem) => {
                    io.to(elem).emit("chat-message", data, sender, socket.id);
                });
            }
        });

        socket.on("disconnect", () => {
            // Instantly find the room the disconnected user was in
            const room = socketToRoom[socket.id];

            if (room) {
                // Tell everyone else in the room that this user left
                for (let i = 0; i < connections[room].length; i++) {
                    io.to(connections[room][i]).emit("user-left", socket.id);
                }

                // Remove the user from the room's connection array
                const index = connections[room].indexOf(socket.id);
                if (index !== -1) {
                    connections[room].splice(index, 1);
                }

                // If the room is now empty, delete it from server memory to save RAM
                if (connections[room].length === 0) {
                    delete connections[room];
                    delete messages[room]; // Optional: clear chat history when room dies
                }

                // Clean up the dictionaries to prevent memory leaks
                delete socketToRoom[socket.id];
                delete timeOnline[socket.id];
            }
            console.log("Socket disconnected:", socket.id);
        });
    });

    return io;
}