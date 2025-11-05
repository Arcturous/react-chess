import { Square } from "./Square";
import { useGameContext } from "../context/GameContext";
import { Piece } from "./Piece";

export const Board = () => {
  const { pieces } = useGameContext();

  const squares = Array.from({ length: 64 }, (_, i) => i);

  return (
    <div className="board">
      {squares.map((i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const isDark = (row + col) % 2 === 1;

        const file = String.fromCharCode(97 + col); // 'a'..'h'
        const rank = 8 - row; // 8..1
        const position = `${file}${rank}`;

        const piece = pieces.find((p) => p.position === position);

        return (
          <Square key={i} isDark={isDark}>
            {piece && <Piece piece={piece} />}
          </Square>
        );
      })}
    </div>
  );
};
