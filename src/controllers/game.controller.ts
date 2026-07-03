import type { IncomingMessage, ServerResponse } from "http";
import { GameService } from "../services/game.service.js";

export class GameController {
  private gameService: GameService;
  private jsonHeader = { 
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*", // Liberação de CORS para o frontend
    "Access-Control-Allow-Methods": "GET, OPTIONS"
  };

  constructor() {
    this.gameService = new GameService();
  }

  public async getAllGames(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const data = await this.gameService.listAllGames();
      res.writeHead(200, this.jsonHeader);
      res.end(JSON.stringify(data));
    } catch {
      res.writeHead(500, this.jsonHeader);
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    }
  }

  public async getFilteredGames(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      // Pega apenas a parte da query da URL (ex: ?genre=RPG)
      const urlQuery = req.url?.split("?")[1];
      const data = await this.gameService.filterGamesByGenre(urlQuery);
      
      res.writeHead(200, this.jsonHeader);
      res.end(JSON.stringify(data));
    } catch {
      res.writeHead(500, this.jsonHeader);
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    }
  }
}