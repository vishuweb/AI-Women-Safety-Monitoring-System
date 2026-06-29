import http from "http";
import app from "./app";
import { config } from "./config";
import { connectDatabase } from "./config/db";
import { initSocketIO } from "./config/socket";

const startServer = async (): Promise<void> => {
  try {
    // 1. Establish database connection
    await connectDatabase();

    // 2. Wrap Express app with HTTP Server to support WebSockets
    const server = http.createServer(app);

    // 3. Initialize Socket.IO real-time channels
    initSocketIO(server);

    // 4. Listen on configuration port
    server.listen(config.port, () => {
      console.log(
        `[Server] Aegis Safety Monitoring Server is active in [${config.nodeEnv}] mode`
      );
      console.log(`[Server] Live REST & socket listener running on: http://localhost:${config.port}`);
    });

    // Handle process shutdown events gracefully
    const handleShutdown = () => {
      console.log("[Server] Received termination signal. Closing HTTP server gracefully...");
      server.close(() => {
        console.log("[Server] HTTP Server closed.");
        process.exit(0);
      });
    };

    process.on("SIGTERM", handleShutdown);
    process.on("SIGINT", handleShutdown);
  } catch (error) {
    console.error(`[Server] Bootstrapping failed: ${(error as Error).message}`);
    process.exit(1);
  }
};

// Initiate server launch sequence
startServer();
