export interface GameModel {
  id: string;
  title: string;
  platform: string;
  genre: string;
  releaseYear: number;
  developer_internal_code: string; // Campo sensível do banco de dados
}