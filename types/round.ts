import type { Category, FigureImage, GuessFeedback, GuessStatus } from "@/types/game";
import type { GenreId } from "@/types/genres";

export interface RoundAnswer {
  id: string;
  name: string;
  bio: string;
  era: string;
  wiki: string;
}

export interface RoundNewResponse {
  token: string;
  hint: string;
  category: Category;
  genre: GenreId;
  genreLabel: string;
  /** Optional visual clue shown with the case. */
  image?: FigureImage;
}

export interface RoundHintResponse {
  hint: string;
  token: string;
  /** Hints now visible. */
  hintsUsed: number;
}

export interface RoundGuessResponse {
  status: GuessStatus;
  correct: boolean;
  hintsUsed: number;
  /** Solo mode only: next hint revealed by a wrong guess. */
  nextHint?: string;
  token?: string;
  answer?: RoundAnswer;
  /** Minted when the round ends — share as /c/[token] to challenge a friend with the same subject. */
  challengeToken?: string;
  /** Room mode, on win: server-computed score and elapsed seconds. */
  score?: number;
  seconds?: number;
  /** Present on a wrong guess that matched a known subject: how close it was. */
  feedback?: GuessFeedback;
}
