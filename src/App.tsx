import { Board } from "./components/Board";
import { Header } from "./components/UI/Header";
import { Footer } from "./components/UI/Footer";
import { GameProvider } from "./context/GameContext";

function App() {
  return (
    <GameProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex justify-center items-center">
          <Board />
        </main>
        <Footer />
      </div>
    </GameProvider>
  );
}

export default App;
