import { Piece as PieceType, pieceSymbols } from "../types/chess";

type PieceProps = {
    piece: PieceType;
};

export const Piece = ({ piece }: PieceProps) => {
    const symbol = pieceSymbols["white"][piece.type]; // always use white symbols
    const color = piece.color === "white" ? "#f0f0f0" : "#000000"; // black or white

    return <span className="piece" style={{ color }}>{symbol}</span>;
};
