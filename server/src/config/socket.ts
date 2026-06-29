import { Server as HTTPServer } from "http";
import { Server as SocketIOServer, Socket } from "socket.io";
import { config } from "./index";

export let io: SocketIOServer;

export const initSocketIO = (server: HTTPServer): SocketIOServer => {
  io = new SocketIOServer(server, {
    cors: {
      origin: config.clientUrl,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  console.log("[Socket.IO] Realtime socket server initialized");

  io.on("connection", (socket: Socket) => {
    console.log(`[Socket.IO] Client connected: ${socket.id}`);

    // Join room based on User ID for targeted notifications
    socket.on("join-room", (userId: string) => {
      socket.join(userId);
      console.log(`[Socket.IO] Socket ${socket.id} joined room: ${userId}`);
    });

    // Realtime location telemetry updates
    socket.on("location-telemetry", (data: { userId: string; lat: number; lng: number }) => {
      console.log(`[Socket.IO] Telemetry update from ${data.userId}: [${data.lat}, ${data.lng}]`);
      // Broadcast location update to active guardians/dispatch monitoring this user
      socket.to(`monitor-${data.userId}`).emit("location-update", data);
    });

    // Handle SOS Alert event
    socket.on("sos-alert", (data: { userId: string; alertId: string; location: { lat: number; lng: number } }) => {
      console.log(`[Socket.IO] !!! SOS ALERT !!! User: ${data.userId}, Alert: ${data.alertId}`);
      // Broadcast emergency alert to active monitoring channels
      socket.broadcast.emit("sos-broadcast", data);
    });

    socket.on("disconnect", () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};
