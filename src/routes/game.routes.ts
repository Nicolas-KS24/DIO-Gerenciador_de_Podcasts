import type { IncomingMessage, ServerResponse } from "http";
import { GameController } from "../controllers/game.controller.js";

export class GameRoutes {
  private gameController: GameController;

  constructor() {
    this.gameController = new GameController();
  }

  public async handleRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const { method, url } = req;
    const baseUrl = url?.split("?")[0] || "";

    // Tratamento de requisições OPTIONS (Pre-flight do CORS)
    if (method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });
      res.end();
      return;
    }

    // Rota: Listagem Geral
    if (method === "GET" && baseUrl === "/api/games") {
      await this.gameController.getAllGames(req, res);
      return;
    }

    // Rota: Busca com Filtro (?genre=RPG)
    if (method === "GET" && baseUrl === "/api/games/search") {
      await this.gameController.getFilteredGames(req, res);
      return;
    }

    // Fallback: Rota Não Encontrada
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found" }));
  }
}