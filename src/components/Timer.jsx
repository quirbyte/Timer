import { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [input, setInput] = useState("00:00:00");
  const [isRunning, setIsRunning] = useState(false);
  const [progressValue, setProgressValue] = useState(0);

  const startTimer = () => {
    setTimeout(() => {
      let getSec = seconds;
      let getMin = minutes;
      let getHr = hours;
      getSec--;
      if (getSec == 0 && getMin == 0 && getHr == 0) {
        return;
      }
      if (getSec < 0) {
        getMin--;
      }
      if (getMin < 0) {
        getHr--;
      }
      setHours(getHr);
      setMinutes(getMin);
      setSeconds(getSec);
    }, 1000);
  };

  const handleReset = () => {
    setIsRunning(false);
    setInput("00:00:00");
    setProgressValue(0);
    setSeconds(0);
  };

  const handleStart = () => {
    startTimer();
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  return (
    <div className="bg-[#161F2F] w-screen h-screen flex justify-center items-center">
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
              strokeDashoffset={progressValue}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>

          <div className="absolute text-white font-bold text-4xl">{input}</div>
        </div>

        <div className="flex gap-2 justify-center items-center">
          <button
            onClick={isRunning ? handlePause : handleStart}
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
