import { createContext, useContext } from "react";
import { useGame } from "../hooks/useGame";

const GameContext = createContext<ReturnType<typeof useGame> | null>(null);

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const game = useGame();
  return <GameContext.Provider value={game}>{children}</GameContext.Provider>;
};

export const useGameContext = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGameContext must be used inside GameProvider");
  return ctx;
};
