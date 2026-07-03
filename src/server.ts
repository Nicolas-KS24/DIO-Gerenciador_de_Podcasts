import http from "http";
import { env } from "./config/env.js";
import { GameRoutes } from "./routes/game.routes.js";

const routes = new GameRoutes();

const server = http.createServer(async (req, res) => {
  await routes.handleRequest(req, res);
});

server.listen(env.PORT, () => {
  console.log(`🎮 Game Vault API is running at http://localhost:${env.PORT}`);
});