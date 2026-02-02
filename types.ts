export interface Game {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  isCustomHtml?: boolean;
  htmlContent?: string;
  url?: string;
  tags: string[];
}

export enum GameCategory {
  ALL = 'All',
  ACTION = 'Action',
  SANDBOX = 'Sandbox',
  PUZZLE = 'Puzzle',
  SPORTS = 'Sports',
  RETRO = 'Retro',
  HORROR = 'Horror'
}
