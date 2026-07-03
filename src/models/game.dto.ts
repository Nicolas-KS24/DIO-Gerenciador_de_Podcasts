import type { GameModel } from "./game.model.js";

// DTO de Saída: Filtra os dados e remove propriedades internas/sensíveis
export interface GameResponseDTO {
  id: string;
  title: string;
  platform: string;
  genre: string;
  releaseYear: number;
}

export class GameMapper {
  public static toResponseDTO(game: GameModel): GameResponseDTO {
    return {
      id: game.id,
      title: game.title,
      platform: game.platform,
      genre: game.genre,
      releaseYear: game.releaseYear,
    };
  }
}