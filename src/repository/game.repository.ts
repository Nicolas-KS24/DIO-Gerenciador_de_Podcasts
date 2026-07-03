import fs from "fs/promises";
import path from "path";
import type { GameModel } from "../models/game.model.js";

export class GameRepository {
  private databasePath = path.resolve("src", "database", "games.json");

  public async findAll(): Promise<GameModel[]> {
    try {
      const rawData = await fs.readFile(this.databasePath, "utf-8");
      return JSON.parse(rawData) as GameModel[];
    } catch {
      // Se o arquivo não existir ou falhar, retorna um array vazio com segurança
      return [];
    }
  }
}