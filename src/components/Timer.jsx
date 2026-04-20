import { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [input, setInput] = useState("00:00:00");
  const [isRunning, setIsRunning] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const circumference = 2 * Math.PI * 45;

  useEffect(() => {
    let interval;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsRunning(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const offset =
    totalSeconds > 0 ? circumference * (1 - seconds / totalSeconds) : 0;

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((secs % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const handleEdit = () => {
    const parts = input.split(":");
    const h = parseInt(parts[0]) || 0;
    const m = parseInt(parts[1]) || 0;
    const s = parseInt(parts[2]) || 0;
    if (h >= 0 && h <= 24 && m >= 0 && s >= 0) {
      const total = h * 3600 + 60 * m + s;

      setTotalSeconds(total);
      setSeconds(total);
      setInput(formatTime(total));
      setIsEditing(false);
    } else {
      setInput("00:00:00");
      setTotalSeconds(0);
      setSeconds(0);
    }

    setIsEditing(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setInput("00:00:00");
    setSeconds(0);
  };

  return (
    <div className="relative bg-[#161F2F] w-screen h-screen flex justify-center items-center">
      <div className="absolute top-10 font-extrabold text-5xl text-amber-200  tracking-wider">
        🕧TIMER🕧
      </div>
      <div className="absolute bottom-10 font-extrabold text-md text-blue-300 italic ">
        Created by quirbyte ✨
      </div>
      <div className="bg-[#1E293B] h-70 w-70 shadow shadow-[#131B2A] rounded-md p-3 flex flex-col">
        <div className="relative h-[85%] flex justify-center items-center">
          <svg
            className="absolute"
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="rgb(39,39,42)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#3397DB"
              strokeWidth="6"
              fill="none"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              className="transition-all duration-1000 ease-linear"
            />
          </svg>

          {isEditing ? (
            <input
              autoFocus
              onBlur={handleEdit}
              onKeyDown={(e) => e.key === "Enter" && handleEdit()}
              className="absolute text-white font-bold text-4xl text-center focus:outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            ></input>
          ) : (
            <div
              onClick={() => {
                setIsEditing(true);
                setIsRunning(false);
                setInput(formatTime(seconds));
              }}
              className="absolute text-white font-bold text-4xl"
            >
              {formatTime(seconds)}
            </div>
          )}
        </div>

        <div className="flex gap-2 justify-center items-center">
          <button
            onClick={() => {
              if(isEditing){
                handleEdit();
              }
              setIsRunning(!isRunning);
            }}
            className="bg-[#4B5563] hover:bg-zinc-600 rounded-md text-white w-50 py-1"
          >
            {isRunning ? "Pause" : "Start"}
          </button>
          <button
            onClick={handleReset}
            className="bg-[#4B5563] hover:bg-zinc-600 rounded-md text-white w-50 py-1"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
