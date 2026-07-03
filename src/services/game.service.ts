import { GameRepository } from "../repository/game.repository.js";
import { GameMapper, type GameResponseDTO } from "../models/game.dto.js";

export class GameService {
  private gameRepository: GameRepository;

  constructor() {
    this.gameRepository = new GameRepository();
  }

  public async listAllGames(): Promise<GameResponseDTO[]> {
    const games = await this.gameRepository.findAll();
    return games.map((game) => GameMapper.toResponseDTO(game));
  }

  public async filterGamesByGenre(urlQuery: string | undefined): Promise<GameResponseDTO[]> {
    const games = await this.gameRepository.findAll();
    
    // Extrator robusto de Query String usando a API nativa do Node URLSearchParams
    const searchParams = new URLSearchParams(urlQuery || "");
    const genreFilter = searchParams.get("genre")?.toLowerCase() || "";

    if (!genreFilter) {
      return games.map((game) => GameMapper.toResponseDTO(game));
    }

    const filtered = games.filter((game) => game.genre.toLowerCase() === genreFilter);
    return filtered.map((game) => GameMapper.toResponseDTO(game));
  }
}