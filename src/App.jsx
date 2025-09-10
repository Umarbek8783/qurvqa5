import { useState, useEffect } from "react";
import "./FrogGame.css";

export default function FrogGame() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(15);
  const [gameOn, setGameOn] = useState(false);
  const [frogPos, setFrogPos] = useState({ x: 100, y: 100 });
  const [frogColor, setFrogColor] = useState("green");

  const colors = ["green", "yellow", "pink", "blue", "red", "purple"];


  useEffect(() => {
    let timer;
    if (gameOn && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }
    if (time === 0) {
      setGameOn(false);
    }
    return () => clearInterval(timer);
  }, [gameOn, time]);

  useEffect(() => {
    let mover;
    if (gameOn && time > 0) {
      mover = setInterval(() => {
        moveFrog();
      }, 1000);
    }
    return () => clearInterval(mover);
  }, [gameOn, time]);


  const startGame = () => {
    setScore(0);
    setTime(15);
    setGameOn(true);
    moveFrog();
  };

  
  const moveFrog = () => {
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 120;
    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);
    const color = colors[Math.floor(Math.random() * colors.length)];
    setFrogPos({ x, y });
    setFrogColor(color);
  };

 
  const handleClick = () => {
    setScore((s) => s + 1);
    moveFrog();
  };

  return (
    <div className="game-container">
   
      <div className="game-info">
        <p>Ball: {score}</p>
        <p>Vaqt: {time}s</p>
      </div>

    
      {gameOn && time > 0 && (
        <div
          onClick={handleClick}
          style={{
            left: frogPos.x,
            top: frogPos.y,
            color: frogColor,
          }}
          className="frog"
        >
          🐸
        </div>
      )}

      {!gameOn && (
        <button onClick={startGame} className="start-btn">
          ▶️
        </button>
      )}

     
      {!gameOn && time === 0 && (
        <div className="game-over">
          O‘yin tugadi! <br /> Sizning ballingiz: {score}
        </div>
      )}
    </div>
  );
}
