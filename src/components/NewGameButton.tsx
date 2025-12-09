import type { JSX } from "react";

export default function NewGameButton({
  isGameOver,
  startnewgame,
}: {
  isGameOver: boolean;
  startnewgame: () => void;
}): JSX.Element {
  return (
    <div className="flexLabels">
      {isGameOver && (
        <button className="newgame" onClick={startnewgame}>
          New Game
        </button>
      )}
    </div>
  );
}
