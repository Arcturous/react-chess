import { useState } from "react";
import { Piece } from "../types/chess";

const initialPieces: Piece[] = [
  // Pawns
  ...Array.from({ length: 8 }, (_, i) => ({
    type: "pawn",
    color: "white",
    position: `${String.fromCharCode(97 + i)}2`,
  } as Piece)),
  ...Array.from({ length: 8 }, (_, i) => ({
    type: "pawn",
    color: "black",
    position: `${String.fromCharCode(97 + i)}7`,
  } as Piece)),
  // Rooks
  { type: "rook", color: "white", position: "a1" },
  { type: "rook", color: "white", position: "h1" },
  { type: "rook", color: "black", position: "a8" },
  { type: "rook", color: "black", position: "h8" },
  // Knights
  { type: "knight", color: "white", position: "b1" },
  { type: "knight", color: "white", position: "g1" },
  { type: "knight", color: "black", position: "b8" },
  { type: "knight", color: "black", position: "g8" },
  // Bishops
  { type: "bishop", color: "white", position: "c1" },
  { type: "bishop", color: "white", position: "f1" },
  { type: "bishop", color: "black", position: "c8" },
  { type: "bishop", color: "black", position: "f8" },
  // Queens
  { type: "queen", color: "white", position: "d1" },
  { type: "queen", color: "black", position: "d8" },
  // Kings
  { type: "king", color: "white", position: "e1" },
  { type: "king", color: "black", position: "e8" },
];

export const useGame = () => {
  const [pieces, setPieces] = useState<Piece[]>(initialPieces);
  return { pieces, setPieces };
};
