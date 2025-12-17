import { useState, useRef } from "react";

function App() {
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);
  const targetTimeRef = useRef(null);

  // Initiate timer (example: 1 hour from now)
  const initiateTimer = () => {
    if (isRunning) return;

    const now = new Date();
    const target = new Date(now.getTime() + 60 * 60 * 1000); // +1 hour
    targetTimeRef.current = target;

    setIsRunning(true);
    startInterval();
  };

  const startInterval = () => {
    timerRef.current = setInterval(() => {
      const now = new Date();
      const diffInSeconds = Math.floor(
        (targetTimeRef.current - now) / 1000
      );

      if (diffInSeconds <= 0) {
        clearInterval(timerRef.current);
        setTimeLeft(0);
        setIsRunning(false);
      } else {
        setTimeLeft(diffInSeconds);
      }
    }, 1000);
  };

  // Stop timer
  const stopTimer = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
  };

  // Resume timer
  const resumeTimer = () => {
    if (isRunning || timeLeft === 0) return;

    const now = new Date();
    targetTimeRef.current = new Date(now.getTime() + timeLeft * 1000);

    setIsRunning(true);
    startInterval();
  };

  // Format seconds → HH:MM:SS
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => String(n).padStart(2, "0");

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const getButtonClass = (active) =>
    `h-16 w-32 rounded-[20px] text-white text-xl font-bold transition-all duration-300
     ${
       active
         ? "bg-green-600 scale-105 shadow-lg"
         : "bg-[#484f4b] opacity-70"
     }`;

  return (
    <div className="min-h-screen w-screen bg-black text-white flex flex-col items-center justify-center gap-6 p-10">
      <h1 className="bg-[#484f4b] h-16 w-56 flex items-center justify-center rounded-[20px] text-xl font-bold">
        Reverse Watch
      </h1>

      <h2 className="text-5xl font-bold tracking-widest">
        {formatTime(timeLeft)}
      </h2>

      <div className="flex gap-8 mt-6">
        <button
          onClick={initiateTimer}
          className={getButtonClass(isRunning && timeLeft > 0)}
        >
          Initiate
        </button>

        <button
          onClick={stopTimer}
          className={getButtonClass(!isRunning && timeLeft > 0)}
        >
          Stop
        </button>

        <button
          onClick={resumeTimer}
          className={getButtonClass(isRunning)}
        >
          Resume
        </button>
      </div>
    </div>
  );
}

export default App;
