type SquareProps = {
  isDark: boolean;
  children?: React.ReactNode;
};

export const Square = ({ isDark, children }: SquareProps) => {
  return (
    <div className={`square ${isDark ? "dark" : "light"}`}>
      {children}
    </div>
  );
};
